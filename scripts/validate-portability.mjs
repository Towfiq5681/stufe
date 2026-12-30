// Run with Node 24: node scripts/validate-portability.mjs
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

const { ankiRows, readBackup, restoreBackup } =
  await import("../src/lib/export-import.ts");
const { loadProgress, exportProgressJson, currentKey } =
  await import("../src/lib/storage.ts");
const { mergeStudyHistory } = await import("../src/lib/cloud-sync.ts");
const { vocabSeed } = await import("../src/data/vocab-seed.ts");
const before = loadProgress();
before.completedLessonIds = ["a1-01"];
before.completedMissionIds = ["bakery"];
const data = new Map([[currentKey(), exportProgressJson(before)]]);
globalThis.window = Object.assign(new EventTarget(), {
  localStorage: {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  },
});
let imports = 0;
window.addEventListener("study-import", () => imports++);
for (const invalid of [
  "{",
  JSON.stringify({ ...before, completedLessonIds: ["missing"] }),
  JSON.stringify({ ...before, schedules: { unknown: {} } }),
]) {
  await assert.rejects(readBackup(new File([invalid], "invalid.json")));
  assert.deepEqual(loadProgress(), before);
}
assert.equal(imports, 0);
const target = {
  ...before,
  completedLessonIds: [],
  completedMissionIds: [],
  dailyDictationCounts: { [before.startDate]: 4 },
};
const file = new File(["\uFEFF" + exportProgressJson(target)], "study.json");
const snapshot = await readBackup(file);
assert.deepEqual(snapshot, target);
const restored = restoreBackup(snapshot);
assert.equal(imports, 1);
assert.deepEqual(loadProgress(), restored);
assert.deepEqual(mergeStudyHistory(restored, before), restored);
assert.deepEqual(mergeStudyHistory(before, restored), restored);
const rows = ankiRows(vocabSeed).split("\n");
assert.equal(rows.length, 2400);
assert.ok(rows.every((row) => row.split("\t").length === 3));
assert.equal(
  rows[0],
  "der Bahnhof\ttrain station · Plural: die Bahnhöfe · „Wie komme ich zum Bahnhof?“\tStufe::A1::Travel",
);
const custom = ankiRows([
  {
    ...vocabSeed[0],
    isCustom: true,
    english: 'station\t"central"\r\nplatform',
  },
]);
assert.equal(custom.split("\t").length, 3);
assert.ok(custom.includes('station ""central"" platform'));
assert.ok(custom.endsWith("::Custom"));
console.log("Backup validation, restore isolation and UTF-8 Anki rows passed.");
