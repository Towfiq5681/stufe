import type { CEFRLevel, NounGender } from "@/types/learning";
import type { BuiltInCard, VocabTheme, VocabCard } from "@/types/srs";

type Entry = [
  id: string,
  theme: VocabTheme,
  german: string,
  english: string,
  exampleDe: string,
  exampleEn: string,
  ...grammar:
    | [gender: NounGender, plural: string]
    | [part: "verb" | "phrase", hint?: VocabCard["caseHint"]]
    | [part: "adj" | "adverb"],
];

export function deck(level: CEFRLevel, entries: Entry[]): BuiltInCard[] {
  return entries.map(
    ([id, theme, german, english, exampleDe, exampleEn, kind, detail]) => {
      const base = { id, level, theme, german, english, exampleDe, exampleEn };
      if (kind === "der" || kind === "die" || kind === "das")
        return { ...base, partOfSpeech: "noun", gender: kind, plural: detail };
      return {
        ...base,
        partOfSpeech: kind,
        gender: null,
        ...(detail === "+ Akk." || detail === "+ Dat."
          ? { caseHint: detail }
          : {}),
      };
    },
  );
}
