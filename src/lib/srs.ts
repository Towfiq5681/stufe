import type {
  CardSchedule,
  LevelFilter,
  ReviewRating,
  VocabCard,
} from "@/types/srs";
export function createInitialSchedule(
  cardId: string,
  today: string,
): CardSchedule {
  return {
    cardId,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    dueDate: today,
  };
}
export function scheduleCard(
  schedule: CardSchedule,
  rating: ReviewRating,
  today: string,
): CardSchedule {
  const quality = ({ 1: 1, 2: 3, 3: 4, 4: 5 } as const)[rating];
  const miss = 5 - quality;
  const easeFactor = Math.max(
    1.3,
    Number(
      (schedule.easeFactor + 0.1 - miss * (0.08 + miss * 0.02)).toFixed(2),
    ),
  );
  const repetitions = rating === 1 ? 0 : Math.min(Number.MAX_SAFE_INTEGER, schedule.repetitions + 1);
  let intervalDays = 1;
  if (rating === 2)
    intervalDays =
      repetitions === 1
        ? 1
        : repetitions === 2
          ? 3
          : Math.max(1, Math.round(schedule.intervalDays * 1.2));
  if (rating === 3)
    intervalDays =
      repetitions === 1
        ? 2
        : repetitions === 2
          ? 6
          : Math.round(schedule.intervalDays * easeFactor);
  if (rating === 4)
    intervalDays =
      repetitions === 1
        ? 4
        : repetitions === 2
          ? 8
          : Math.max(2, Math.round(schedule.intervalDays * easeFactor * 1.3));
  // Repeated Review Ahead sessions can otherwise exceed the ISO date range.
  intervalDays = Math.min(36500, Math.max(1, intervalDays));
  const next = new Date(today + "T00:00:00Z");
  next.setUTCDate(next.getUTCDate() + intervalDays);
  return {
    ...schedule,
    repetitions,
    intervalDays,
    easeFactor,
    lastReviewed: today,
    dueDate: next.toISOString().slice(0, 10),
  };
}
export function previewIntervals(schedule: CardSchedule, today: string) {
  const label = (rating: ReviewRating) =>
    scheduleCard(schedule, rating, today).intervalDays + "d";
  return {
    1: schedule.repetitions === 0 ? "Retry" : label(1),
    2: label(2),
    3: label(3),
    4: label(4),
  };
}
export function isNewCard(schedule?: CardSchedule) {
  return !schedule || (!schedule.lastReviewed && !schedule.intervalDays);
}
export function getDueCards(
  cards: VocabCard[],
  schedules: Record<string, CardSchedule>,
  today: string,
  levelFilter: LevelFilter = "All",
  remainingNew = 20,
) {
  const due: VocabCard[] = [],
    fresh: VocabCard[] = [];
  for (const card of cards) {
    if (levelFilter !== "All" && card.level !== levelFilter) continue;
    const schedule = schedules[card.id];
    if (schedule && schedule.dueDate > today) continue;
    if (isNewCard(schedule)) fresh.push(card);
    else due.push(card);
  }
  return due
    .sort((a, b) =>
      schedules[a.id].dueDate.localeCompare(schedules[b.id].dueDate),
    )
    .concat(fresh.slice(0, Math.max(0, remainingNew)));
}
