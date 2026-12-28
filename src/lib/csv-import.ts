import { parts, type VocabCard } from "@/types/srs";
import { stages } from "./curriculum-plan";
import { vocabSeed } from "@/data/vocab-seed";

const fields = [
  "german",
  "gender",
  "plural",
  "partOfSpeech",
  "level",
  "english",
  "exampleDe",
  "exampleEn",
] as const;
export const csvHeader = fields.join(",");
export type CardDraft = Omit<VocabCard, "id" | "isCustom">;
export function cardKey(c: CardDraft) {
  return [
    c.level,
    c.german.normalize("NFC").toLocaleLowerCase("de-DE"),
    c.partOfSpeech,
  ].join("|");
}
export function validateCard(values: Record<string, string>): CardDraft | null {
  const level = stages.find((s) => s.level === values.level)?.level;
  const partOfSpeech = parts.find((p) => p === values.partOfSpeech);
  if (!level || !partOfSpeech) return null;
  const noun = partOfSpeech === "noun";
  const gender = values.gender || null;
  if (noun ? !gender : !!gender) return null;
  if (
    gender !== null &&
    gender !== "der" &&
    gender !== "die" &&
    gender !== "das"
  )
    return null;
  const german = noun
    ? values.german.replace(/^(der|die|das)(?:\s+|$)/i, "")
    : values.german;
  const plural = values.plural.replace(/^die\s+/i, "") || undefined;
  if (!german || !values.english || (!noun && plural)) return null;
  return {
    level,
    partOfSpeech,
    german,
    gender,
    plural,
    english: values.english,
    exampleDe: values.exampleDe,
    exampleEn: values.exampleEn,
  };
}
export function customCard(
  draft: CardDraft,
  id = "custom-" + crypto.randomUUID(),
): VocabCard {
  return { ...draft, id, isCustom: true };
}
// Delimiters and line breaks inside a quoted field are literal text.
function* records(source: string) {
  const text = source.replace(/^\uFEFF/, "");
  let row: string[] = [],
    field = "",
    quoted = false,
    closed = false,
    invalid = false;
  for (let i = 0; i <= text.length; i++) {
    const c = text[i];
    if (quoted && c !== undefined) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
      continue;
    }
    if (c === "," || c === "\r" || c === "\n" || c === undefined) {
      if (c === undefined && !row.length && !field && !closed && !quoted) break;
      row.push(field);
      field = "";
      closed = false;
      if (c !== ",") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        yield invalid || quoted ? null : row;
        row = [];
        invalid = false;
      }
    } else if (c === '"' && !field && !closed) quoted = true;
    else {
      if (closed || c === '"') invalid = true;
      field += c;
    }
  }
}
export function parseCsv(source: string, customCards: VocabCard[]) {
  const rows = records(source);
  const header = rows.next().value;
  const ready: CardDraft[] = [];
  const invalid: number[] = [];
  let duplicates = 0;
  const error =
    !header ||
    header.length !== fields.length ||
    fields.some((key, i) => header[i] !== key);
  if (error) return { ready, invalid, duplicates, error };
  const seen = new Set([...vocabSeed, ...customCards].map(cardKey));
  let index = 1;
  for (const row of rows) {
    index++;
    const draft =
      row && row.length === fields.length
        ? validateCard(
            Object.fromEntries(fields.map((key, i) => [key, row[i].trim()])),
          )
        : null;
    if (!draft) {
      invalid.push(index);
      continue;
    }
    const key = cardKey(draft);
    if (seen.has(key)) {
      duplicates++;
      continue;
    }
    seen.add(key);
    ready.push(draft);
  }
  return { ready, invalid, duplicates, error };
}
