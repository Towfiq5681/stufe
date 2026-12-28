import type { CEFRLevel, NounGender } from "@/types/learning";
import type { PartOfSpeech, VocabCard } from "@/types/srs";

type Entry = [
  id: string,
  german: string,
  english: string,
  exampleDe: string,
  exampleEn: string,
  ...grammar:
    | [gender: NounGender, plural: string]
    | [part: Exclude<PartOfSpeech, "noun">],
];
export function deck(level: CEFRLevel, entries: Entry[]): VocabCard[] {
  return entries.map(
    ([id, german, english, exampleDe, exampleEn, kind, plural]) => {
      const base = { id, level, german, english, exampleDe, exampleEn };
      return kind === "der" || kind === "die" || kind === "das"
        ? { ...base, partOfSpeech: "noun", gender: kind, plural }
        : { ...base, partOfSpeech: kind, gender: null };
    },
  );
}
