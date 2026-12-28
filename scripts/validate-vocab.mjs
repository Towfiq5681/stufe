// Run with Node 24: node scripts/validate-vocab.mjs
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// Match Next's extensionless imports when running the TypeScript data in Node.
registerHooks({
  resolve(specifier, context, nextResolve) {
    return nextResolve(
      specifier.startsWith(".") && !specifier.endsWith(".ts")
        ? specifier + ".ts"
        : specifier,
      context,
    );
  },
});
const { vocabSeed: cards } = await import("../src/data/vocab-seed.ts");
const { getDueCards } = await import("../src/lib/srs.ts");
const original = [
  "bahnhof",
  "wohnung",
  "buch",
  "freund",
  "frage",
  "kind",
  "tag",
  "stadt",
  "brot",
  "zeit",
  "heissen",
  "wohnen",
  "kommen",
  "essen",
  "aufstehen",
  "einkaufen",
  "anrufen",
  "brauchen",
  "teuer",
  "gern",
  "termin",
  "haltestelle",
  "geschenk",
  "rechnung",
  "beruf",
  "nachricht",
  "umsteigen",
  "mitbringen",
  "abholen",
  "freuen",
  "treffen",
  "anmelden",
  "guenstig",
  "wichtig",
  "leid",
  "erfahrung",
  "vorschlag",
  "ergebnis",
  "moeglichkeit",
  "vorteil",
  "bewerbung",
  "bewerben",
  "teilnehmen",
  "entscheiden",
  "abhaengen",
  "kuemmern",
  "vermeiden",
  "zuverlaessig",
  "zustaendig",
  "meinung",
  "auswirkung",
  "zusammenhang",
  "beruecksichtigen",
  "ausschlaggebend",
  "einerseits",
  "zwar",
  "je",
  "betracht",
  "verfuegung",
  "massnahmen",
];
const counts = { A1: 0, A2: 0, B1: 0, B2: 0 };
const ids = new Set(),
  keys = new Set();
let nouns = 0;
for (const c of cards) {
  for (const field of ["id", "german", "english", "exampleDe", "exampleEn"])
    assert.ok(
      typeof c[field] === "string" && c[field].trim(),
      c.id + " missing " + field,
    );
  assert.ok(Object.hasOwn(counts, c.level), c.id);
  counts[c.level]++;
  const key = [c.level, c.german.toLowerCase(), c.partOfSpeech].join("|");
  assert.ok(!ids.has(c.id), "Duplicate ID: " + c.id);
  assert.ok(!keys.has(key), "Duplicate card: " + key);
  ids.add(c.id);
  keys.add(key);
  if (c.partOfSpeech === "noun") {
    nouns++;
    assert.ok(["der", "die", "das"].includes(c.gender), c.id);
    assert.doesNotMatch(c.german, /^(der|die|das)\s/i, c.id);
    assert.ok(typeof c.plural === "string" && c.plural.trim(), c.id);
    assert.doesNotMatch(c.plural, /^die\s/i, c.id);
  } else {
    assert.ok(["verb", "adj", "phrase"].includes(c.partOfSpeech), c.id);
    assert.equal(c.gender, null, c.id);
    assert.ok(!("plural" in c), c.id);
  }
}
assert.equal(cards.length, 600);
assert.deepEqual(counts, { A1: 150, A2: 150, B1: 150, B2: 150 });
for (const id of original) assert.ok(ids.has(id), "Missing original ID: " + id);
console.log(counts, {
  total: cards.length,
  nouns,
  nonNouns: cards.length - nouns,
  duplicateIds: cards.length - ids.size,
  duplicateKeys: cards.length - keys.size,
  preserved: original.length,
});
const today = "2026-12-25";
const schedules = Object.fromEntries(
  cards
    .slice(0, 55)
    .map((c, i) => [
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
