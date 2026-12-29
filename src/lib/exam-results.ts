import {
  examModules,
  type CEFRLevel,
  type ExamAttempt,
} from "@/types/learning";

export function examResults(attempts: ExamAttempt[], level: CEFRLevel) {
  // Later entries win ties when two attempts share a calendar date.
  const history = attempts
    .filter((a) => a.level === level)
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date));
  const results = examModules.map((module) => ({
    module,
    score: history.find((a) => a.module === module)?.score,
  }));
  const passed = results.every((r) => r.score !== undefined && r.score >= 60);
  return { history, results, passed };
}
