import type { CEFRLevel, NounGender } from "@/types/learning";

// Plain text has no grammatical styling. Only mark nominative singular examples.
export type LessonCell =
  | string
  | { nominative: NounGender; noun?: string }
  | { sounds: string[] };

type Question = {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
};
export type Lesson = {
  id: string;
  level: CEFRLevel;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  objective: string;
  sections: {
    heading: string;
    explanation: string;
    alphabet?: [letter: string, name: string, spokenText: string][];
    table?: { headers: string[]; rows: LessonCell[][]; stackOnMobile?: boolean };
    bullets?: string[];
  }[];
  examples: { de: string; en: string; note?: string }[];
  dialogue: { title: string; lines: { speaker: string; de: string; en: string }[] };
  commonMistake: { wrong: string; right: string; why: string };
  checkpoint: [Question, Question, Question];
  nextPractice: {
    drillTopic?: string;
    voiceScenario?: "conversation" | "roleplay" | "pronunciation";
  };
};
