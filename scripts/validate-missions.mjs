// Run with Node 24: node scripts/validate-missions.mjs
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

const { voiceMissions: missions } =
  await import("../src/data/voice-missions.ts");
const { missionPassed, reportTurns } =
  await import("../src/lib/call-report.ts");
const { aiInput } = await import("../src/lib/ai-schema.ts");
const { loadProgress, parse } = await import("../src/lib/storage.ts");
assert.equal(missions.length, 12);
assert.equal(new Set(missions.map((m) => m.id)).size, 12);
for (const level of ["A1", "A2", "B1", "B2"])
  assert.equal(missions.filter((m) => m.level === level).length, 3);
for (const m of missions) {
  assert.equal(m.objectives.length, 3);
  assert.equal(new Set(m.objectives).size, 3);
  assert.ok([3, 4].includes(m.starterPhrases.length));
  for (const text of [
    m.id,
    m.title,
    m.settingEn,
    m.aiRolePersonaDe,
    m.openingLineDe,
    ...m.objectives,
    ...m.starterPhrases,
  ])
    assert.ok(text.trim());
}
const grade = (overallScore, count) =>
  missionPassed({
    overallScore,
    objectivesCompleted: [0, 1, 2].map((i) => ({ met: i < count })),
  });
assert.ok(grade(60, 2));
assert.ok(!grade(59, 3));
assert.ok(!grade(100, 1));
const transcript = reportTurns([
  { speaker: "You", text: "Hallo" },
  { speaker: "You", text: "Guten Tag" },
  ...Array(45).fill({ speaker: "Coach", text: "X".repeat(800) }),
]);
assert.equal(transcript.length, 40);
assert.equal(
  transcript.reduce((n, t) => n + t.text.length, 0),
  6000,
);
const valid = (lines) =>
  aiInput.safeParse({ mode: "grade_live_call", level: "A1", transcript: lines })
    .success;
assert.ok(valid(transcript));
assert.ok(!valid([...transcript, transcript[0]]));
assert.ok(!valid(transcript.slice(1)));
transcript[0].text += " ";
assert.ok(!valid(transcript));
const prior = loadProgress();
delete prior.completedMissionIds;
const restore = (completedMissionIds) =>
  parse(JSON.stringify({ ...prior, completedMissionIds })).progress
    .completedMissionIds;
assert.deepEqual(restore(undefined), []);
const ids = missions.map((m) => m.id);
assert.deepEqual(restore(ids), ids);
assert.throws(() => restore(["unknown"]));
assert.throws(() => restore([...ids, ids[0]]));
console.log(
  "12 missions, grading thresholds, transcript limits, migration and history checks passed.",
);
