import type { CEFRLevel, NounGender } from "./learning";
export const parts = ["noun", "verb", "adj", "phrase", "adverb"] as const;
export type PartOfSpeech = (typeof parts)[number];
export type VocabCard = {
  id: string;
  german: string;
  partOfSpeech: PartOfSpeech;
  gender: NounGender | null;
  plural?: string;
  caseHint?: "+ Akk." | "+ Dat.";
  english: string;
  exampleDe: string;
  exampleEn: string;
  level: CEFRLevel;
  isCustom?: boolean;
};
export type CardSchedule = {
  cardId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueDate: string;
  lastReviewed?: string;
};
export type ReviewRating = 1 | 2 | 3 | 4;
export type LevelFilter = CEFRLevel | "All";
