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
const { lessons } = await import("../src/data/lessons/index.ts");
const { pipeline, studyLinks } =
  await import("../src/data/lessons/pipeline.ts");
const { vocabSeed } = await import("../src/data/vocab/index.ts");
const { passages } = await import("../src/data/reading-listening.ts");
const { grammarSeed } = await import("../src/data/grammar-seed.ts");
const { sentences } = await import("../src/data/sentence-builder.ts");
const { verbs } = await import("../src/data/irregular-verbs.ts");
const { mocks } = await import("../src/data/mock-exams.ts");
function text(...values) {
  for (const v of values)
    assert(typeof v === "string" && v.trim(), JSON.stringify(values));
}
function unique(values, n) {
  assert.equal(values.length, n);
  assert.equal(new Set(values).size, n);
}
function question(q) {
  text(q.prompt, q.explanation, ...q.options);
  unique(q.options, q.options.length);
  assert(
    Number.isInteger(q.correctIndex) && q.options[q.correctIndex],
    q.prompt,
  );
}
unique(
  lessons.map((x) => x.id),
  48,
);
unique(
  grammarSeed.map((x) => x.sentence),
  40,
);
unique(
  sentences.map((x) => x.chips.join(" ")),
  40,
);
unique(
  verbs.map((x) => x.infinitive),
  60,
);
for (const v of verbs) {
  text(v.english, v.present3sg, v.praeteritum, v.partizipII, v.exampleDe);
  assert(["hat", "ist"].includes(v.auxiliary));
  assert.equal(v.perfekt, v.auxiliary + " " + v.partizipII);
}
for (const [level, n] of Object.entries({ A1: 5, A2: 6, B1: 8, B2: 10 })) {
  const atLevel = (x) => x.level === level;
  for (const list of [grammarSeed, sentences])
    assert.equal(list.filter(atLevel).length, 10);
  const stage = lessons.filter(atLevel);
  assert.equal(stage.length, 12);
  for (const [i, l] of stage.entries()) {
    assert.equal(
      l.id,
      level.toLowerCase() + "-" + String(i + 1).padStart(2, "0"),
    );
    text(l.title, l.subtitle, l.objective, ...Object.values(l.commonMistake));
    assert(
      l.sections.length &&
        l.examples.length >= 5 &&
        l.dialogue.lines.length >= 2,
      l.id,
    );
    for (const x of [...l.examples, ...l.dialogue.lines]) text(x.de, x.en);
    for (const s of l.sections) {
      text(s.heading, s.explanation);
      if (s.table)
        for (const row of s.table.rows)
          assert.equal(row.length, s.table.headers.length, l.id);
    }
    assert.equal(l.checkpoint.length, 3);
    l.checkpoint.forEach(question);
    const links = studyLinks(l.id, level);
    const query = (k) => new URL(links[k], "https://stufe.test").searchParams;
    for (const k of ["review", "passage", "drill"])
      assert.equal(query(k).get("level"), level);
    assert(
      vocabSeed.some(
        (c) => atLevel(c) && c.theme === query("review").get("theme"),
      ),
      l.id,
    );
    assert(
      passages.some(
        (p) => atLevel(p) && p.id === query("passage").get("passage"),
      ),
      l.id,
    );
    assert(["cloze", "sentence", "verbs"].includes(pipeline[l.id].drillMode));
    assert.equal(
      links.exam,
      i === 11 ? "/practice?tab=exams&level=" + level : undefined,
    );
  }
  for (const module of ["Lesen", "Hören"]) {
    const parts = mocks[level][module];
    assert.equal(parts.flatMap((p) => p.questions).length, n);
    for (const part of parts)
      for (const q of part.questions) {
        question(q);
        text(q.proofQuoteDe);
        assert(part.lines.includes(q.proofQuoteDe));
      }
  }
  for (const module of ["Schreiben", "Sprechen"]) {
    const tasks = mocks[level][module];
    assert(tasks.length);
    for (const task of tasks) text(task.title, task.promptDe, ...task.bullets);
  }
}
for (const g of grammarSeed) {
  assert(g.sentence.includes("___"));
  question({
    prompt: g.sentence,
    options: g.options,
    correctIndex: g.answer,
    explanation: g.rule,
  });
}
for (const s of sentences) text(s.rule, s.english, s.explanation, ...s.chips);
console.log(
  "48 lessons, 144 checkpoints, all study links, 40 clozes, 40 sentences, 180 verb forms and 4 exams (58 questions) passed.",
);

const { getDueCards, createInitialSchedule, scheduleCard } =
  await import("../src/lib/srs.ts");
const today = "2026-12-31";
assert.deepEqual(getDueCards([], {}, today), []);
let schedule = createInitialSchedule("a", today);
for (let i = 0; i < 30; i++) {
  schedule = scheduleCard(schedule, 4, today);
  assert.match(schedule.dueDate, /^\d{4}-\d{2}-\d{2}$/);
  assert(schedule.dueDate > today);
}
const { readBody } = await import("../src/app/api/read-body.ts");
const request = (body) =>
  new Request("https://stufe.test", { method: "POST", body });
assert.equal(await readBody(request("ü"), 2), "ü");
await assert.rejects(readBody(request("ü".repeat(2049)), 4096));
await assert.rejects(readBody(request(new Uint8Array([255])), 4096));
console.log(
  "Empty filters, extended Review Ahead and streamed API body limits passed.",
);
