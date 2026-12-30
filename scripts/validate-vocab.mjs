// Run with Node 24: node scripts/validate-vocab.mjs
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import legacy from "./legacy-vocab.json" with { type: "json" };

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
const { vocabSeed: cards } = await import("../src/data/vocab-seed.ts");
const { vocabIds } = await import("../src/data/vocab/ids.ts");
assert.deepEqual([...vocabIds].sort(), cards.map(c=>c.id).sort(), "Storage vocabulary IDs are out of date");
const { parts, vocabThemes } = await import("../src/types/srs.ts");
const { getDueCards } = await import("../src/lib/srs.ts");
const { loadProgress, parse } = await import("../src/lib/storage.ts");

const counts = { A1: 0, A2: 0, B1: 0, B2: 0 };
const ids = new Set(),
  keys = new Set();
const normalize = (value) =>
  value
    .normalize("NFKC")
    .toLocaleLowerCase("de-DE")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/u, "")
    .trim();
let nouns = 0,
  hints = 0;
function checkForm(value, id) {
  assert.match(value, /^\p{Lu}/u, id);
  assert.doesNotMatch(value, /^(der|die|das)\s/i, id);
}
for (const c of cards) {
  for (const field of [
    "id",
    "german",
    "english",
    "exampleDe",
    "exampleEn",
    "theme",
  ]) {
    const v = c[field];
    assert.ok(
      typeof v === "string" && v && v === v.trim(),
      c.id + " invalid " + field,
    );
    // "for example" is a valid gloss of "zum Beispiel".
    assert.doesNotMatch(
      v,
      /\b(?:TODO|TBD|placeholder)\b|^example[.!]?$/i,
      c.id,
    );
  }
  assert.ok(
    Object.hasOwn(counts, c.level) && parts.includes(c.partOfSpeech),
    c.id,
  );
  assert.ok(vocabThemes.includes(c.theme), c.id);
  counts[c.level]++;
  const key = normalize(c.german) + "|" + c.partOfSpeech;
  assert.ok(!ids.has(c.id), "Duplicate ID: " + c.id);
  assert.ok(!keys.has(key), "Duplicate card: " + key);
  ids.add(c.id);
  keys.add(key);
  if (Object.hasOwn(legacy, c.id))
    assert.equal(
      [c.level, c.german, c.partOfSpeech].join("|"),
      legacy[c.id],
      c.id,
    );
  if (c.partOfSpeech === "noun") {
    nouns++;
    assert.ok(["der", "die", "das"].includes(c.gender), c.id);
    checkForm(c.german, c.id);
    assert.ok(
      typeof c.plural === "string" && c.plural.trim() === c.plural,
      c.id,
    );
    if (!["—", "no plural"].includes(c.plural)) checkForm(c.plural, c.id);
  } else {
    assert.equal(c.gender, null, c.id);
    assert.ok(!("plural" in c), c.id);
  }
  if (c.caseHint !== undefined) {
    hints++;
    assert.ok(
      ["phrase", "verb"].includes(c.partOfSpeech) &&
        ["+ Akk.", "+ Dat."].includes(c.caseHint),
      c.id,
    );
  }
  if (c.partOfSpeech === "verb") {
    if (/ (auf|an|über|in|für|um|gegen|durch)$/.test(c.german)) {
      // Two-way prepositions are governed by the individual verb.
      const dative = [
        "teilnehmen an",
        "leiden an",
        "zweifeln an",
        "beruhen auf",
        "basieren auf",
      ];
      assert.equal(
        c.caseHint,
        dative.includes(c.german) ? "+ Dat." : "+ Akk.",
        c.id,
      );
    }
    if (/ (mit|von|zu|nach|aus|bei|vor|unter|zwischen)$/.test(c.german))
      assert.equal(c.caseHint, "+ Dat.", c.id);
  }
}
assert.equal(cards.length, 2400);
assert.deepEqual(counts, { A1: 600, A2: 600, B1: 600, B2: 600 });
assert.equal(Object.keys(legacy).length, 600);
for (const id of Object.keys(legacy))
  assert.ok(ids.has(id), "Missing legacy ID: " + id);
for (const level of Object.keys(counts))
  for (const theme of vocabThemes)
    assert.ok(
      cards.some((c) => c.level === level && c.theme === theme),
      level + " missing " + theme,
    );
console.log(counts, {
  total: cards.length,
  nouns,
  nonNouns: cards.length - nouns,
  hints,
  duplicateIds: cards.length - ids.size,
  duplicateKeys: cards.length - keys.size,
  preserved: Object.keys(legacy).length,
  themes: vocabThemes.length,
});
const today = "2026-12-25";
const schedules = Object.fromEntries(
  cards.slice(0, 55).map((c, i) => [
    c.id,
    {
      cardId: c.id,
      intervalDays: 1,
      repetitions: 1,
      easeFactor: 2.5,
      dueDate: i === 54 ? "2026-12-20" : today,
    },
  ]),
);
assert.equal(getDueCards(cards, {}, today).length, 20);
for (const available of [0, 10, 20, 30, 50]) {
  const due = getDueCards(cards, schedules, today, "All", available);
  assert.equal(due.length, 55 + available);
  assert.equal(due[0].id, cards[54].id);
  assert.equal(
    getDueCards(cards, schedules, today, "B2", available).length,
    available,
  );
}
console.log(
  "Passed queue checks with 55 scheduled reviews and 0–50 new cards.",
);

const before = loadProgress(today);
for (const cardId of Object.keys(legacy))
  before.schedules[cardId] = {
    cardId,
    intervalDays: 6,
    repetitions: 2,
    easeFactor: 2.5,
    dueDate: today,
  };
assert.deepEqual(
  parse(JSON.stringify(before)).progress.schedules,
  before.schedules,
);
console.log("All legacy schedules survived storage round trip.");
