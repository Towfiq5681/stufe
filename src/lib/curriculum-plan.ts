import type {
  CEFRLevel,
  DailyTask,
  MilestoneStage,
  UserProgress,
} from "@/types/learning";

export const stages: MilestoneStage[] = [
  { level: "A1", start: 1, end: 60 },
  { level: "A2", start: 61, end: 120 },
  { level: "B1", start: 121, end: 210 },
  { level: "B2", start: 211, end: 300 },
];

export function localDate(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
// UTC is used only to number calendar labels, independent of local DST.
function ordinal(date: string) {
  return Date.parse(date + "T00:00:00Z") / 86400000;
}
const stageDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "short",
  day: "numeric",
  year: "numeric",
});
export function stageDateRange(startDate: string, start: number, end: number) {
  const dayOne = ordinal(startDate);
  const date = (day: number) => new Date((dayOne + day - 1) * 86400000);
  return stageDate.formatRange(date(start), date(end));
}
export function getDaysUntilStart(start: string, today = localDate()) {
  return Math.max(0, ordinal(start) - ordinal(today));
}
export function getCurrentDay(start: string, today = localDate()) {
  return Math.max(0, Math.min(300, ordinal(today) - ordinal(start) + 1));
}
export function getStageForDay(day: number) {
  return stages.find((stage) => stage.end >= day) ?? stages[3];
}
export const taskIds = ["vocab", "grammar", "listening", "output"] as const;
const durations = {
  45: [15, 15, 10, 5],

  90: [30, 30, 20, 10],
  120: [40, 40, 27, 13],
  150: [50, 50, 33, 17],
  180: [60, 60, 40, 20],
};
export function getProjectedLevel(goal: UserProgress["dailyGoal"]): CEFRLevel | "B1+" {
  const hours = (goal * 300) / 60;
  if (hours >= 850) return "B2";
  if (hours >= 600) return "B1+";
  return goal >= 90 ? "B1" : "A2";
}
export function getTodayTasks(goal: UserProgress["dailyGoal"]): DailyTask[] {
  return taskIds.map((id, i) => ({
    id,
    title: [
      "Vocabulary SRS",
      "Grammar focus",
      "Listening & shadowing",
      "Output practice",
    ][i],
    minutes: durations[goal][i],
  }));
}
export function finishedDates(progress: UserProgress, today: string) {
  return Object.keys(progress.completed).filter(
    (date) =>
      date >= progress.startDate &&
      date <= today &&
      progress.completed[date].length === taskIds.length,
  );
}
export function getStreak(dates: string[], today: string) {
  const days = new Set(dates.map(ordinal));
  let cursor = ordinal(today);
  if (!days.has(cursor)) cursor--;
  let count = 0;
  while (days.has(cursor--)) count++;
  return count;
}
export function getPaceStatus(start: string, today: string, finished: number) {
  if (today < start) return null;
  const due = Math.min(300, Math.max(0, ordinal(today) - ordinal(start)));
  if (finished < due) return "Behind";
  if (finished > due) return "Ahead";
  return "On track";
}
