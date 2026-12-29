import { z } from "zod";

export const categories = {
  gender: "Gender",
  case: "Case",
  word_order: "Word order",
  verb: "Verbs",
  vocab: "Vocab",
  writing_speaking: "Writing/Speaking",
} as const;
const limit = 150;
const line = z.string().trim().min(1).max(1200);
const entry = z.strictObject({
  id: z.string().min(1).max(2400),
  source: z.enum([
    "flashcard",
    "grammar",
    "sentence",
    "verb",
    "ai_grader",
    "dictation",
  ]),
  category: z.enum([
    "gender",
    "case",
    "word_order",
    "verb",
    "vocab",
    "writing_speaking",
  ]),
  level: z.enum(["A1", "A2", "B1", "B2"]),
  prompt: line,
  userAnswer: line,
  correctAnswer: line,
  ruleNote: line,
  count: z.number().int().positive(),
  lastMissedAt: z.iso.datetime(),
  resolved: z.boolean(),
});
export type MistakeEntry = z.infer<typeof entry>;
export type Category = keyof typeof categories;
export type Attempt = Pick<
  MistakeEntry,
  | "source"
  | "category"
  | "prompt"
  | "correctAnswer"
  | "userAnswer"
  | "ruleNote"
  | "level"
> & { right: boolean; key?: string };
export type RecordDrill = (attempts: Attempt[]) => void;

export const notebook = z
  .array(
    entry.refine(
      (m) =>
        m.id.startsWith(m.source + ":") && m.id.length > m.source.length + 1,
    ),
  )
  .max(limit)
  .refine((rows) => new Set(rows.map((r) => r.id)).size === rows.length);
function compact(text: string) {
  return text
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 1200)
    .trim();
}
function recent(entries: MistakeEntry[]) {
  return entries
    .sort(
      (a, b) =>
        Number(a.resolved) - Number(b.resolved) ||
        b.lastMissedAt.localeCompare(a.lastMissedAt),
    )
    .slice(0, limit);
}
export function capture(
  entries: MistakeEntry[],
  attempts: Attempt[],
  stamp: string,
) {
  const map = new Map(entries.map((m) => [m.id, m]));
  for (const {
    right,
    key,
    source,
    level,
    category,
    prompt,
    userAnswer,
    correctAnswer,
    ruleNote,
  } of attempts) {
    const id =
      source +
      ":" +
      compact(key ?? prompt)
        .toLocaleLowerCase("de-DE")
        .slice(0, 1200);
    const prev = map.get(id);
    if (right) {
      if (prev && !prev.resolved) map.set(id, { ...prev, resolved: true });
    } else {
      map.set(id, {
        id,
        source,
        category,
        level,
        prompt: compact(prompt),
        userAnswer: compact(userAnswer),
        correctAnswer: compact(correctAnswer),
        ruleNote: compact(ruleNote),
        lastMissedAt: stamp,
        resolved: false,
        count: Math.min(Number.MAX_SAFE_INTEGER, (prev?.count ?? 0) + 1),
      });
    }
  }
  return recent([...map.values()]);
}

// Resolution wins for the same miss. A later miss reopens the item.
export function mergeMistakes(base: MistakeEntry[], other: MistakeEntry[]) {
  const map = new Map(base.map((m) => [m.id, m]));
  for (const row of other) {
    const old = map.get(row.id);
    if (!old) {
      map.set(row.id, row);
      continue;
    }
    const winner = row.lastMissedAt > old.lastMissedAt ? row : old;
    const count = Math.max(row.count, old.count);
    const resolved =
      winner.resolved ||
      (row.lastMissedAt === old.lastMissedAt && row.resolved);
    if (winner !== old || count !== old.count || resolved !== old.resolved)
      map.set(row.id, { ...winner, count, resolved });
  }
  const result = recent([...map.values()]);
  return result.length === base.length && result.every((m, i) => m === base[i])
    ? base
    : result;
}
export function grammarCategory(rule: string): Category {
  if (
    /word order|verb.final|end of|\bposition|clause|connector|inversion|comes last/i.test(
      rule,
    )
  )
    return "word_order";
  if (
    /direct object|case|dative|accusative|genitive|nominative|preposition|article|ending/i.test(
      rule,
    )
  )
    return "case";
  if (
    /verb|tense|particip|passive|modal|conjugat|perfect|subjunctive/i.test(rule)
  )
    return "verb";
  return "vocab";
}
export function activeMistakes(rows: MistakeEntry[]) {
  return rows
    .filter((r) => !r.resolved)
    .sort(
      (a, b) =>
        b.count - a.count || b.lastMissedAt.localeCompare(a.lastMissedAt),
    );
}
export function countsFor(rows: MistakeEntry[]) {
  const counts = new Map<Category, number>();
  for (const row of rows)
    counts.set(row.category, (counts.get(row.category) ?? 0) + 1);
  return counts;
}
// Use a closed vocabulary for free-text corrections so personal details
// never become part of a later tutor or voice prompt.
function correctionPattern(m: MistakeEntry) {
  const topic = grammarCategory(m.ruleNote);
  const terms = m.correctAnswer
    .toLowerCase()
    .match(
      /\b(?:der|die|das|dem|den|ein|eine|einen|einem|einer|ich|du|er|sie|wir|ihr|bin|bist|ist|sind|war|haben|hat|habe|weil|dass|wenn|obwohl|mit|nach|bei|zum|zur|in|an|auf)\b/g,
    );
  return (
    categories[topic] +
    (terms?.length ? " · " + terms.slice(0, 5).join(" ") : " in sentences")
  );
}
export function patterns(rows: MistakeEntry[]) {
  const active = activeMistakes(rows);
  const summaries = new Set<string>();
  for (const m of active) {
    // No drafts, failed answers, explanations, or names from grader submissions.
    const example =
      m.source === "ai_grader"
        ? correctionPattern(m)
        : m.source === "verb"
          ? m.prompt + " " + m.correctAnswer
          : m.source === "grammar"
            ? m.prompt.replace("___", m.correctAnswer)
            : m.correctAnswer;
    summaries.add(
      (categories[m.category] + " · " + m.level + " · " + example)
        .replace(/[^\p{L}\p{M}0-9 .,!?'’:/()·-]/gu, " ")
        .replace(/ +/g, " ")
        .slice(0, 120)
        .trim(),
    );
    if (summaries.size === 5) break;
  }
  return [...summaries];
}
