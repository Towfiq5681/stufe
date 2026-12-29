// Run with Node 24: node scripts/validate-passages.mjs
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({
  resolve(name, context, next) {
    if (name.startsWith("@/"))
      name = new URL("../src/" + name.slice(2) + ".ts", import.meta.url).href;
    if (
      name.startsWith(".") &&
      !name.endsWith(".ts") &&
      context.parentURL?.includes("/src/")
    )
      name += ".ts";
    const result = next(name, context);
    return result.url.endsWith(".ts")
      ? { ...result, format: "module-typescript" }
      : result;
  },
});
const { passages } = await import("../src/data/reading-listening.ts");
const { passageSchema, spokenLine, ranges } =
  await import("../src/lib/passage.ts");
const { loadProgress, parse } = await import("../src/lib/storage.ts");
const { customCard } = await import("../src/lib/csv-import.ts");
const { createInitialSchedule, scheduleCard } =
  await import("../src/lib/srs.ts");
const { mergeStudyHistory } = await import("../src/lib/cloud-sync.ts");

assert.equal(passages.length, 24);
assert.equal(new Set(passages.map((p) => p.id)).size, 24);
const today = "2026-12-29";
const progress = loadProgress(today);
const legacy = { ...progress };
delete legacy.completedPassageIds;
delete legacy.dailyListeningCounts;
const migrated = parse(JSON.stringify(legacy));
assert.ok(migrated.migrated);
assert.deepEqual(migrated.progress, progress);
for (const level of Object.keys(ranges)) {
  const group = passages.filter((p) => p.level === level);
  assert.equal(group.length, 6);
  console.log(
    level,
    group.map(
      (p) => p.paragraphs.map(spokenLine).join(" ").split(/\s+/).length,
    ),
  );
  for (const p of group) {
    passageSchema.parse(p);
    progress.completedPassageIds.push(p.id);
    for (const word of p.glossary) {
      const card = customCard({ ...word, level });
      progress.customCards.push(card);
      progress.schedules[card.id] = scheduleCard(
        createInitialSchedule(card.id, today),
        3,
        today,
      );
    }
  }
}
progress.dailyListeningCounts[today] = 24;
const restored = parse(JSON.stringify(progress)).progress;
assert.deepEqual(restored, progress);
const merged = mergeStudyHistory(migrated.progress, restored);
assert.deepEqual(merged.completedPassageIds, progress.completedPassageIds);
assert.deepEqual(merged.dailyListeningCounts, progress.dailyListeningCounts);
assert.throws(() =>
  parse(JSON.stringify({ ...progress, dailyListeningCounts: { [today]: -1 } })),
);
assert.throws(() =>
  parse(JSON.stringify({ ...progress, completedPassageIds: ["bad"] })),
);
const bad = structuredClone(passages[0]);
bad.questions[0].proofQuoteDe = "Das stimmt nicht.";
assert.equal(passageSchema.safeParse(bad).success, false);
console.log(
  "Validated 24 passages, 96 questions,",
  progress.customCards.length,
  "SM-2 card round trips and progress migration.",
);
