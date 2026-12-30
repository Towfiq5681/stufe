// Run with Node 24: node scripts/validate-analytics.mjs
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

const { studyDays, studyStats } = await import("../src/lib/study-analytics.ts");
const { loadProgress, parse } = await import("../src/lib/storage.ts");
const { vocabSeed } = await import("../src/data/vocab-seed.ts");
const p = loadProgress("2026-03-30");
assert.equal(studyStats(p).score, 0);
const prior = { ...p };
delete prior.dailyDictationCounts;
assert.deepEqual(
  parse(JSON.stringify(prior)).progress.dailyDictationCounts,
  {},
);
const today = p.startDate;
const days = studyDays(p, today);
assert.equal(new Set(days.map((d) => d.date)).size, 90);
assert.equal(days[0].date, "2025-12-31");
assert.equal(days.at(-1).date, today);
p.completed[today] = ["grammar"];
p.dailyGrammarCounts[today] = 3;
p.dailyReviewCounts[today] = 10;
p.dailyListeningCounts[today] = 8;
p.dailyOutputCounts[today] = 3;
assert.equal(studyDays(p, today).at(-1).intensity, 4);
for (const level of ["a1", "a2", "b1", "b2"]) {
  for (let i = 1; i <= 12; i++)
    p.completedLessonIds.push(level + "-" + String(i).padStart(2, "0"));
  for (let i = 1; i <= 6; i++)
    p.completedPassageIds.push(level + "-studio-0" + i);
}
p.completedPassageIds.push("studio-ai-extra");
p.grammarStats.attempted = 500;
p.schedules = Object.fromEntries(
  vocabSeed.map((c) => [c.id, { intervalDays: 21 }]),
);
p.completedMissionIds = (
  await import("../src/data/voice-missions.ts")
).voiceMissions.map((m) => m.id);
p.examAttempts = ["Lesen", "Hören", "Schreiben", "Sprechen"].map((module) => ({
  module,
  level: "B2",
  score: 60,
  date: today,
}));
assert.equal(studyStats(p).score, 100);
p.examAttempts.push({ ...p.examAttempts[0], score: 59 });
assert.equal(studyStats(p).score, 95);
assert.equal(studyStats(p).weakest.value, 3);
console.log(
  "Analytics dates, migration, activity, caps and module thresholds passed.",
);
