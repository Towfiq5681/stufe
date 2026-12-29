import type { CEFRLevel } from "@/types/learning";
import type { VocabTheme } from "@/types/srs";

export type DrillMode = "cloze" | "sentence" | "verbs";
type Plan = {
  vocabTheme: VocabTheme;
  passageId: string;
  drillMode: DrillMode;
  gateExamLevel?: CEFRLevel;
};
function plan(
  vocabTheme: VocabTheme,
  passageId: string,
  drillMode: DrillMode,
  gateExamLevel?: CEFRLevel,
): Plan {
  return { vocabTheme, passageId, drillMode, gateExamLevel };
}

export const pipeline: Record<string, Plan> = {
  "a1-01": plan("People & Daily Life", "a1-studio-03", "cloze"),
  "a1-02": plan("People & Daily Life", "a1-studio-06", "sentence"),
  "a1-03": plan("Health & Wellbeing", "a1-studio-04", "sentence"),
  "a1-04": plan("People & Daily Life", "a1-studio-06", "verbs"),
  "a1-05": plan("Travel & Transit", "a1-studio-05", "sentence"),
  "a1-06": plan("Home & City", "a1-studio-02", "cloze"),
  "a1-07": plan("Food & Services", "a1-studio-01", "cloze"),
  "a1-08": plan("Food & Services", "a1-studio-03", "cloze"),
  "a1-09": plan("Travel & Transit", "a1-studio-05", "verbs"),
  "a1-10": plan("Health & Wellbeing", "a1-studio-04", "verbs"),
  "a1-11": plan("Home & City", "a1-studio-02", "sentence"),
  "a1-12": plan("Food & Services", "a1-studio-01", "sentence", "A1"),
  "a2-01": plan("People & Daily Life", "a2-studio-06", "cloze"),
  "a2-02": plan("Food & Services", "a2-studio-04", "sentence"),
  "a2-03": plan("Travel & Transit", "a2-studio-02", "cloze"),
  "a2-04": plan("Home & City", "a2-studio-03", "sentence"),
  "a2-05": plan("Food & Services", "a2-studio-04", "verbs"),
  "a2-06": plan("Travel & Transit", "a2-studio-02", "verbs"),
  "a2-07": plan("Grammar & Connectors", "a2-studio-06", "sentence"),
  "a2-08": plan("Health & Wellbeing", "a2-studio-01", "verbs"),
  "a2-09": plan("Home & City", "a2-studio-03", "cloze"),
  "a2-10": plan("Health & Wellbeing", "a2-studio-01", "sentence"),
  "a2-11": plan("Grammar & Connectors", "a2-studio-05", "sentence"),
  "a2-12": plan("Media & Society", "a2-studio-05", "verbs", "A2"),
  "b1-01": plan("Home & City", "b1-studio-04", "cloze"),
  "b1-02": plan("Travel & Transit", "b1-studio-03", "cloze"),
  "b1-03": plan("Work & Career", "b1-studio-02", "sentence"),
  "b1-04": plan("Grammar & Connectors", "b1-studio-06", "sentence"),
  "b1-05": plan("Travel & Transit", "b1-studio-01", "sentence"),
  "b1-06": plan("People & Daily Life", "b1-studio-05", "sentence"),
  "b1-07": plan("Home & City", "b1-studio-04", "cloze"),
  "b1-08": plan("Work & Career", "b1-studio-02", "cloze"),
  "b1-09": plan("Travel & Transit", "b1-studio-01", "cloze"),
  "b1-10": plan("Grammar & Connectors", "b1-studio-05", "verbs"),
  "b1-11": plan("Travel & Transit", "b1-studio-03", "verbs"),
  "b1-12": plan("Exam & Argumentation", "b1-studio-06", "sentence", "B1"),
  "b2-01": plan("Media & Society", "b2-studio-02", "sentence"),
  "b2-02": plan("Work & Career", "b2-studio-01", "verbs"),
  "b2-03": plan("Nature & Economy", "b2-studio-03", "cloze"),
  "b2-04": plan("Work & Career", "b2-studio-04", "sentence"),
  "b2-05": plan("Grammar & Connectors", "b2-studio-06", "sentence"),
  "b2-06": plan("Work & Career", "b2-studio-04", "cloze"),
  "b2-07": plan("People & Daily Life", "b2-studio-05", "verbs"),
  "b2-08": plan("Grammar & Connectors", "b2-studio-03", "sentence"),
  "b2-09": plan("Media & Society", "b2-studio-01", "cloze"),
  "b2-10": plan("Home & City", "b2-studio-02", "verbs"),
  "b2-11": plan("Exam & Argumentation", "b2-studio-05", "cloze"),
  "b2-12": plan("Exam & Argumentation", "b2-studio-06", "sentence", "B2"),
};
export function examLink(level: CEFRLevel) {
  return "/practice?tab=exams&level=" + level;
}
export function studyLinks(id: string, level: CEFRLevel) {
  const { vocabTheme, passageId, drillMode, gateExamLevel } = pipeline[id];
  return {
    review: "/review?" + new URLSearchParams({ level, theme: vocabTheme }),
    passage:
      "/practice?" +
      new URLSearchParams({ tab: "read-listen", level, passage: passageId }),
    drill:
      "/practice?" +
      new URLSearchParams({ tab: "drills", mode: drillMode, level }),
    exam: gateExamLevel ? examLink(gateExamLevel) : undefined,
  };
}
