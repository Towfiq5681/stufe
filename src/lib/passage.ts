import { z } from "zod";
import { parts } from "@/types/srs";

export const ranges = {
  A1: [60, 110],
  A2: [110, 170],
  B1: [180, 260],
  B2: [260, 360],
} as const;
const text = z.string().trim().min(1);
const line = z.union([
  text.max(1200),
  z.strictObject({ speaker: text.max(50), text: text.max(1200) }),
]);
export function spokenLine(p: z.infer<typeof line>) {
  return typeof p === "string" ? p : p.text;
}
const glossaryWord = z
  .strictObject({
    german: text.max(120),
    gender: z.enum(["der", "die", "das"]).nullable(),
    plural: text.max(120).optional(),
    partOfSpeech: z.enum(parts),
    caseHint: z.enum(["+ Akk.", "+ Dat."]).optional(),
    english: text.max(200),
    exampleDe: text.max(400),
    exampleEn: text.max(400),
  })
  .refine((c) => {
    if (c.partOfSpeech === "noun") {
      const bare = (s: string) =>
        /^\p{Lu}/u.test(s) && !/^(der|die|das)\s/i.test(s);
      return (
        c.gender &&
        bare(c.german) &&
        (!c.plural || bare(c.plural)) &&
        !c.caseHint
      );
    }
    return (
      !c.gender &&
      !c.plural &&
      (!c.caseHint || ["verb", "phrase"].includes(c.partOfSpeech))
    );
  });
const distinct = (items: string[]) =>
  new Set(items.map((s) => s.toLowerCase())).size === items.length;
const question = z
  .strictObject({
    prompt: text.max(400),
    options: z.array(text.max(250)).min(2).max(3),
    correctIndex: z.number().int().min(0).max(2),
    explanation: text.max(600),
    proofQuoteDe: text.max(600),
  })
  .refine(
    (q) =>
      q.correctIndex < q.options.length &&
      distinct(q.options) &&
      (q.options.length === 3 || q.options.join("|") === "Richtig|Falsch"),
  );

const fields = {
  level: z.enum(["A1", "A2", "B1", "B2"]),
  format: z.enum([
    "Announcement",
    "Dialogue",
    "Email",
    "Article",
    "Interview",
    "Editorial",
  ]),
  title: text.max(140),
  estimatedMinutes: z.number().int().min(1).max(30),
  recommendedMode: z.enum(["Hören", "Lesen"]),
  paragraphs: z.array(line).min(2).max(30),
  englishSummary: text.max(6000),
  glossary: z.array(glossaryWord).min(5).max(8),
  questions: z.array(question).length(4),
};
export const passageSchema = z
  .strictObject({ id: text.max(100), ...fields })
  .refine((p) => {
    const lines = p.paragraphs.map(spokenLine);
    const count = lines.join(" ").split(/\s+/).length;
    const [min, max] = ranges[p.level];
    const dialogue = ["Dialogue", "Interview"].includes(p.format);
    return (
      count >= min &&
      count <= max &&
      p.paragraphs.every((l) => (typeof l !== "string") === dialogue) &&
      distinct(p.questions.map((q) => q.prompt)) &&
      distinct(p.glossary.map((c) => c.german)) &&
      p.questions.every(
        (q) =>
          lines.some((l) =>
            l.split(/(?<=[.!?…])\s+/).includes(q.proofQuoteDe),
          ) && /[.!?…]$/.test(q.proofQuoteDe),
      )
    );
  });
export type Passage = z.infer<typeof passageSchema>;
export const generatedPassage = z.strictObject({
  ...fields,
  glossary: z.array(glossaryWord).length(6),
});
