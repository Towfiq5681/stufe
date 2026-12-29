// Run with Node 24: node scripts/validate-listening.mjs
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

const { dictation } = await import("../src/data/dictation.ts");
const { shadowing } = await import("../src/data/shadowing.ts");
const { dictationDiff: diff } = await import("../src/lib/dictation-diff.ts");
const { loadProgress, parse } = await import("../src/lib/storage.ts");
const all = [...dictation, ...shadowing];
assert.equal(new Set(all.map((i) => i.id)).size, 64);
assert.equal(
  new Set(all.map((i) => i.german.normalize("NFC").toLowerCase())).size,
  64,
);
for (const level of ["A1", "A2", "B1", "B2"]) {
  assert.equal(dictation.filter((i) => i.level === level).length, 10);
  assert.equal(shadowing.filter((i) => i.level === level).length, 6);
}
for (const item of all) {
  assert(Object.values(item).every((s) => s.trim()));
  assert.equal(diff(item.german, item.german).accuracy, 100);
}
for (const { stressGuide, german } of shadowing) {
  const clean = (t) => t.toUpperCase().replace(/[|↗↘\s]/gu, "");
  assert.equal(clean(stressGuide), clean(german));
}
const kinds = (a, b) => diff(a, b).tokens.map((t) => t.kind);
assert.deepEqual(kinds("Der Bahnhof ist schön.", "Der bahnhof ist schon"), [
  "exact",
  "near",
  "exact",
  "near",
]);
assert.deepEqual(kinds("Große Straße", "Grosse Strasse"), ["near", "near"]);
assert.deepEqual(kinds("Das ist mein Haus.", "Das mein Haus"), [
  "exact",
  "missing",
  "exact",
  "exact",
]);
assert.deepEqual(kinds("Er kommt", "Er nie kommt"), [
  "exact",
  "extra",
  "exact",
]);
assert.deepEqual(kinds("dem Mann", "den Mann"), ["wrong", "exact"]);
assert.equal(diff("a b c d e f g h i j", "a b c d e f g h I").accuracy, 85);
assert.equal(diff("a b c d e f", "a b c d e").accuracy, 83);
assert.equal(
  diff("Heute ist es schön.", "Heute    ist es schön").accuracy,
  100,
);
const previous = loadProgress("2026-12-30");
delete previous.shadowingCounts;
const migrated = parse(JSON.stringify(previous));
assert(migrated.migrated);
assert.deepEqual(migrated.progress, { ...previous, shadowingCounts: {} });
const counts = Object.fromEntries(shadowing.map((s) => [s.id, 2]));
const read = (shadowingCounts) =>
  parse(JSON.stringify({ ...previous, shadowingCounts })).progress
    .shadowingCounts;
assert.deepEqual(read(counts), counts);
assert.throws(() => read({ invalid: 1 }));
assert.throws(() => read({ [shadowing[0].id]: -1 }));
console.log(
  "40 dictations and 24 shadowing lines verified. Diff, stress guides, migration and round-trip passed.",
);
