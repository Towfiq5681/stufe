import { weakSpots } from "./coaching";
import { z } from "zod";
const text = z.string().trim().min(1);
const turn = z.strictObject({ role: z.enum(["user", "model"]), text });
const level = z.enum(["A1", "A2", "B1", "B2"]);
const scenario = z.enum(["conversation", "debate", "roleplay", "grammar"]);
const replyLanguage = z.enum(["de", "en"]).default("de");
const audio = {
  level,
  mimeType: z.enum(["audio/webm", "audio/mp4", "audio/ogg", "audio/wav"]),
  audioBase64: z.string().min(4).max(2_500_000),
};
const topic = text
  .max(80)
  .refine((value) => /\p{L}/u.test(value) && !/[\r\n]/.test(value));
const callTurn = z.strictObject({
  role: z.enum(["user", "assistant"]),
  text: z
    .string()
    .max(6000)
    .refine((value) => !!value.trim()),
});
const reportNote = text.max(500);
export const liveReport = z.strictObject({
  overallScore: z.number().min(0).max(100),
  objectivesCompleted: z
    .array(
      z.strictObject({
        objective: reportNote,
        met: z.boolean(),
        note: reportNote,
      }),
    )
    .max(3),
  strengths: z.array(reportNote).min(1).max(2),
  corrections: z
    .array(
      z.strictObject({
        original: reportNote,
        corrected: reportNote,
        explanation: reportNote,
      }),
    )
    .max(3),
  nativeUpgrades: z.array(reportNote).length(2),
});
export type LiveReport = z.infer<typeof liveReport>;
export type CallTurn = z.infer<typeof callTurn>;
export const aiInput = z.discriminatedUnion("mode", [
  z.strictObject({
    mode: z.literal("grade_live_call"),
    level,
    missionId: text.max(64).optional(),
    transcript: z
      .array(callTurn)
      .min(2)
      .max(40)
      .refine(
        (lines) =>
          lines.filter((t) => t.role === "user").length >= 2 &&
          lines.reduce((sum, t) => sum + t.text.length, 0) <= 6000,
      ),
  }),
  z.strictObject({
    mode: z.literal("generate_passage"),
    level,
    topic: topic.min(2),
  }),
  z.strictObject({
    mode: z.literal("generate_grammar_drills"),
    level,
    topic: topic.optional(),
    excludePrompts: z.array(text.max(320)).max(15).optional(),
  }),
  z.strictObject({
    mode: z.literal("generate_vocab_cards"),
    level,
    topic: topic.min(2),
    existingWords: z.array(text.max(120)).max(50).optional(),
  }),
  z.strictObject({
    ...audio,
    mode: z.literal("grade_speaking"),
    promptTitle: text.max(200),
    promptText: text.max(1500),
    contentPoints: z.array(text.max(400)).min(3).max(4),
  }),
  z.strictObject({
    ...audio,
    mode: z.literal("tutor_audio"),
    replyLanguage,
    weakSpots,
    tutorMode: scenario,
    history: z.array(turn).max(10),
  }),
  z.strictObject({ mode: z.literal("grade"), promptId: text, draft: text }),
  z.strictObject({
    mode: z.literal("tutor"),
    replyLanguage,
    weakSpots,
    level,
    scenario,
    history: z.array(turn),
    message: text,
  }),
]);
const corrections = z
  .array(z.strictObject({ original: text, corrected: text, reason: text }))
  .max(6);
const score = z.number().min(0).max(25);
export const grade = z.strictObject({
  estimatedScore: z.number().min(0).max(100),
  subscores: z.strictObject({
    task: score,
    coherence: score,
    vocabulary: score,
    grammar: score,
  }),
  bullets: z
    .array(z.strictObject({ text, covered: z.boolean(), note: text }))
    .min(3)
    .max(4),
  corrections,
  upgrades: z.array(text).length(2),
  summary: text,
});
export const tutor = z.strictObject({
  replyDe: z.string().trim(),
  replyEn: z.string().trim(),
  corrections,
});
export type AiInput = z.infer<typeof aiInput>;
export type Grade = z.infer<typeof grade>;
export type Reply = z.infer<typeof tutor>;

export const speaking = z.strictObject({
  transcript: text,
  estimatedScore: z.number().min(0).max(100),
  subscores: z.strictObject({
    taskCompletion: score,
    pronunciationAndIntonation: score,
    fluency: score,
    grammarAndVocab: score,
  }),
  contentPointsCovered: z
    .array(z.strictObject({ point: text, covered: z.boolean() }))
    .min(3)
    .max(4),
  pronunciationTips: z.array(text).min(2).max(4),
  corrections: z
    .array(
      z.strictObject({ original: text, corrected: text, explanation: text }),
    )
    .max(6),
  modelAnswerDe: text,
});
export const audioReply = z.strictObject({
  userTranscript: text,
  replyDe: z.string().trim(),
  replyEn: z.string().trim(),
  quickTip: z.string(),
});
export type SpeakingGrade = z.infer<typeof speaking>;
export type AudioReply = z.infer<typeof audioReply>;

const normalized = (value: string) =>
  value.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("de-DE");
const distinct = (values: string[]) =>
  new Set(values.map(normalized)).size === values.length;
const drill = z
  .strictObject({
    topic: text.max(100),
    prompt: text.max(320),
    options: z.array(text.max(100)).length(4),
    correctIndex: z.number().int().min(0).max(3),
    explanation: text.max(420),
    sentenceDe: text.max(420),
  })
  .refine(
    (q) =>
      /^[^_]*_____[^_]*$/.test(q.prompt) &&
      !/\s[.,;:!?]/.test(q.prompt) &&
      distinct(q.options) &&
      q.options.every((o) => !o.includes("_")) &&
      q.sentenceDe ===
        q.prompt.replace("_____", () => q.options[q.correctIndex]),
  );
export const generatedDrills = z
  .array(drill)
  .length(5)
  .refine((items) => distinct(items.map((item) => item.prompt)));
const bareNoun = (value: string) =>
  /^\p{Lu}/u.test(value) && !/^(der|die|das)(?:\s|$)/i.test(value);
function validHint(term: string, hint: string | null) {
  const ending = term.split(/\s+/).at(-1)?.toLowerCase();
  if (!ending) return false;
  if (["für", "um", "gegen", "durch", "ohne"].includes(ending))
    return hint === "+ Akk.";
  if (
    ["aus", "bei", "mit", "nach", "von", "zu", "seit", "gegenüber"].includes(
      ending,
    )
  )
    return hint === "+ Dat.";
  if (
    [
      "auf",
      "über",
      "an",
      "in",
      "vor",
      "unter",
      "neben",
      "zwischen",
      "hinter",
    ].includes(ending)
  )
    return hint !== null;
  return hint === null;
}
const generatedCard = z
  .strictObject({
    german: text.max(120),
    gender: z.enum(["der", "die", "das"]).nullable(),
    plural: text.max(120).nullable(),
    partOfSpeech: z.enum(["Noun", "Verb", "Adjective", "Phrase", "Adverb"]),
    caseHint: z.enum(["+ Akk.", "+ Dat."]).nullable(),
    english: text.max(200),
    exampleDe: text.max(360),
    exampleEn: text.max(360),
  })
  .refine((card) =>
    card.partOfSpeech === "Noun"
      ? card.gender !== null &&
        bareNoun(card.german) &&
        (card.plural === null || bareNoun(card.plural)) &&
        card.caseHint === null
      : card.gender === null &&
        card.plural === null &&
        (card.partOfSpeech === "Verb" ||
        (card.partOfSpeech === "Phrase" && card.caseHint !== null)
          ? validHint(card.german, card.caseHint)
          : card.caseHint === null),
  );
export const generatedCards = z
  .array(generatedCard)
  .length(10)
  .refine((items) => distinct(items.map((item) => item.german)));
export type GeneratedCard = z.infer<typeof generatedCard>;
export type GeneratedDrill = z.infer<typeof drill>;
