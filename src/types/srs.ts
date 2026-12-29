import type { CEFRLevel, NounGender } from "./learning";
export const parts = ["noun", "verb", "adj", "phrase", "adverb"] as const;
export type PartOfSpeech = (typeof parts)[number];
export const vocabThemes = [
  "People & Daily Life",
  "Home & City",
  "Food & Services",
  "Work & Career",
  "Travel & Transit",
  "Health & Wellbeing",
  "Media & Society",
  "Nature & Economy",
  "Grammar & Connectors",
  "Exam & Argumentation",
] as const;
export type VocabTheme = typeof vocabThemes[number];
export type ThemeFilter = VocabTheme | "All" | "Custom";
export type BuiltInCard = VocabCard & { theme: VocabTheme };
export type VocabCard = {
  theme?: VocabTheme;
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
