import { vocabSeed } from "@/data/vocab-seed";
import type { UserProgress } from "@/types/learning";
import { examResults } from "./exam-results";
import { localDate } from "./curriculum-plan";

const sum = (counts: Record<string, number>) =>
  Object.values(counts).reduce((a, b) => a + b, 0);
export function studyDays(p: UserProgress, today: string) {
  const end = new Date(today + "T12:00:00");
  return Array.from({ length: 90 }, (_, i) => {
    const day = new Date(end);
    day.setDate(day.getDate() + i - 89);
    const date = localDate(day);
    const tasks = p.completed[date]?.length ?? 0;
    const reviews = p.dailyReviewCounts[date] ?? 0;
    const drills = p.dailyGrammarCounts[date] ?? 0;
    const listening = p.dailyListeningCounts[date] ?? 0;
    const output = p.dailyOutputCounts[date] ?? 0;
    const count = tasks + reviews + drills + listening + output;
    const intensity =
      count >= 25 ? 4 : count >= 10 ? 3 : count >= 4 ? 2 : count ? 1 : 0;
    return {
      date,
      intensity,
      summary: `${tasks} ${tasks === 1 ? "task" : "tasks"} · ${reviews} reviews · ${drills} drills · ${listening} listening · ${output} output`,
    };
  });
}

export function studyStats(p: UserProgress) {
  const mastered = vocabSeed.filter(
    (c) => p.schedules[c.id]?.intervalDays >= 21,
  ).length;
  const passed = examResults(p.examAttempts, "B2").results.filter(
    (r) => (r.score ?? 0) >= 60,
  ).length;
  const passages = p.completedPassageIds.filter(
    (id) => !id.startsWith("studio-ai-"),
  ).length;
  const pillars = [
    {
      name: "Lessons",
      action: "Continue the course",
      value: p.completedLessonIds.length,
      goal: 48,
      weight: 20,
      detail: "A1–B2 course",
      href: "/learn",
    },
    {
      name: "Vocabulary mastered",
      action: "Review vocabulary",
      value: mastered,
      goal: vocabSeed.length,
      weight: 20,
      detail: sum(p.dailyReviewCounts).toLocaleString("en-US") + " reviews",
      href: "/review",
    },
    {
      name: "Read & Listen",
      action: "Read and listen",
      value: passages,
      goal: 24,
      weight: 15,
      detail:
        sum(p.dailyDictationCounts) +
        " dictations · " +
        sum(p.shadowingCounts) +
        " shadowing sessions",
      href: "/practice?tab=read-listen",
    },
    {
      name: "Active production",
      action: "Practice grammar",
      value: p.grammarStats.attempted,
      goal: 140,
      weight: 15,
      detail: "Grammar, sentence and verb reps",
      href: "/practice?tab=drills",
    },
    {
      name: "Voice missions",
      action: "Try a voice mission",
      value: p.completedMissionIds.length,
      goal: 12,
      weight: 10,
      detail: "Passed roleplays",
      href: "/practice?tab=tutor",
    },
    {
      name: "Goethe B2 modules",
      action: "Take a B2 module",
      value: passed,
      goal: 4,
      weight: 20,
      detail: "Latest score of 60 or higher",
      href: "/practice?tab=exams&level=B2",
    },
  ].map((x) => ({ ...x, ratio: Math.min(1, x.value / x.goal) }));
  const weakest = pillars.reduce((a, b) => (a.ratio <= b.ratio ? a : b));
  const score = pillars.reduce((n, x) => n + x.ratio * x.weight, 0);
  return {
    pillars,
    weakest,
    score: weakest.ratio === 1 ? 100 : Math.min(99, Math.round(score)),
  };
}
