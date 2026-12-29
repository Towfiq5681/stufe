// Run with Node 24: node scripts/validate-mistakes.mjs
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

const { capture, mergeMistakes, patterns, grammarCategory } =
  await import("../src/lib/mistakes.ts");
const { loadProgress, parse } = await import("../src/lib/storage.ts");
const { weakSpots } = await import("../src/lib/coaching.ts");
const legacy = loadProgress("2026-12-30");
delete legacy.mistakes;
legacy.completedLessonIds = ["a1-01"];
const migrated = parse(JSON.stringify(legacy));
assert(migrated.migrated);
assert.deepEqual(migrated.progress, { ...legacy, mistakes: [] });
const attempt = {
  source: "grammar",
  category: "case",
  level: "A1",
  prompt: "Ich nehme ___ Bus.",
  userAnswer: "der",
  correctAnswer: "den",
  ruleNote: "Masculine direct object",
  right: false,
};
const record = (rows, attempt, i) =>
  capture(rows, [attempt], new Date(i * 1000).toISOString());
let rows = record([], attempt, 1);
rows = record(rows, { ...attempt, prompt: "  Ich  nehme ___ Bus. " }, 2);
assert.equal(rows.length, 1);
assert.equal(rows[0].count, 2);
const fixed = record(rows, { ...attempt, right: true }, 3);
assert(mergeMistakes(rows, fixed)[0].resolved);
assert(mergeMistakes(fixed, rows)[0].resolved);
assert.deepEqual(patterns(fixed), []);
rows = record(fixed, attempt, 4);
assert(!mergeMistakes(fixed, rows)[0].resolved);
assert.equal(rows[0].count, 3);
for (let i = 5; i < 175; i++)
  rows = record(rows, { ...attempt, prompt: attempt.prompt + " " + i }, i);
assert.equal(rows.length, 150);
assert(rows[0].prompt.endsWith("174"));
assert.equal(patterns(rows).length, 5);
assert(weakSpots.safeParse(patterns(rows)).success);
assert.equal(grammarCategory("Dative preposition"), "case");
const privateExample = {
  ...rows[0],
  source: "ai_grader",
  userAnswer: "Private",
  correctAnswer: "Ich bin Anna.",
};
assert(!patterns([privateExample]).join().includes("Anna"));
assert(!patterns([privateExample]).join().includes("Private"));
const roundtrip = (mistakes) =>
  parse(JSON.stringify({ ...legacy, mistakes })).progress.mistakes;
assert.deepEqual(roundtrip(rows), rows);
for (const invalid of [
  [...rows, rows[0]],
  [rows[0], rows[0]],
  [{ ...rows[0], count: -1 }],
  [{ ...rows[0], resolved: "true" }],
  null,
])
  assert.throws(() => roundtrip(invalid));
for (const invalid of [
  Array(6).fill("case"),
  ["a".repeat(121)],
  ["\n"],
  ["<tag>"],
  42,
])
  assert(!weakSpots.safeParse(invalid).success);
console.log(
  "Fehlerbuch migration, deduplication, resolution, merge, 150-entry limit, round-trip and coaching checks passed.",
);
