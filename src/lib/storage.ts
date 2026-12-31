import { findMission } from "@/data/voice-missions";
import { notebook } from "./mistakes";
import { outputPrompts } from "@/data/output-prompts";
import { parts } from "@/types/srs";
import { vocabIds } from "@/data/vocab/ids";
import {
  newCardLimits,
  examModules,
  goals,
  type UserProgress,
} from "@/types/learning";
import { localDate, taskIds } from "./curriculum-plan";

const guestKey = "stufe-b2.progress";
export const epoch = "1970-01-01T00:00:00.000Z";
let key = guestKey;
export function currentKey() {
  return key;
}
export function selectCache(userId?: string) {
  key = userId ? guestKey + "." + userId : guestKey;
  if (!userId) return;
  // Claim guest study history once. Signing out never exposes the account cache.
  try {
    const guest = localStorage.getItem(guestKey);
    if (!guest) return;
    const local = parse(guest).progress;
    const stored = localStorage.getItem(key);
    if (stored) {
      const account = parse(stored).progress;
      if (!hasHistory(local)) {
        localStorage.removeItem(guestKey);
        return;
      }
      if (hasHistory(account)) {
        const guestWins = local.restoredAt !== account.restoredAt
          ? (local.restoredAt ?? epoch) > (account.restoredAt ?? epoch)
          : local.updatedAt > account.updatedAt;
        localStorage.setItem(key + ".backup", guestWins ? stored : guest);
        if (!guestWins) {
          localStorage.removeItem(guestKey);
          return "Kept the newer account history. A device backup was saved.";
        }
      }
    }
    localStorage.setItem(key, guest);
    localStorage.removeItem(guestKey);
    if (stored) return "Kept your newer device history.";
  } catch {
    return "Could not move local study history. Check browser storage.";
  }
}
export function hasHistory(p: UserProgress) {
  return (
    p.updatedAt !== epoch ||
    p.dailyGoal !== 120 ||
    p.newCardsPerDay !== 20 ||
    !!(
      p.completedPassageIds.length ||
      p.completedMissionIds.length ||
      p.mistakes.length ||
      p.completedLessonIds.length ||
      p.lastLessonId ||
      p.grammarStats.attempted ||
      p.examAttempts.length ||
      p.customCards.length ||
      [
        p.completed,
        p.schedules,
        p.gates,
        p.dailyReviewCounts,
        p.dailyNewCounts,
        p.dailyNewExtras,
        p.dailyListeningCounts,
        p.dailyDictationCounts,
        p.shadowingCounts,
        p.dailyGrammarCounts,
        p.outputDrafts,
        p.dailyOutputCounts,
      ].some((group) => Object.keys(group).length)
    )
  );
}
function validDate(value: unknown): value is string {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    value.startsWith("0000")
  )
    return false;
  const date = new Date(value + "T00:00:00Z");
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

function validTimestamp(value: unknown) {
  return (
    typeof value === "string" &&
    /^\d{4}-/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString() === value
  );
}
function initialReview() {
  return { schedules: {}, customCards: [], dailyReviewCounts: {}, gates: {} };
}
function record(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}
function count(v: unknown): v is number {
  return typeof v === "number" && Number.isSafeInteger(v) && v >= 0;
}
function validShadowingCounts(value: unknown): value is Record<string, number> {
  return record(value) && Object.entries(value).every(
    ([id, n]) => /^shadowing-[ab][12]-0[1-6]$/.test(id) && count(n),
  );
}
function dailyCounts(value: unknown): value is Record<string, number> {
  return (
    record(value) &&
    Object.entries(value).every(([date, n]) => validDate(date) && count(n))
  );
}
function validDrafts(value: unknown): value is UserProgress["outputDrafts"] {
  return (
    record(value) &&
    Object.entries(value).every(
      ([id, draft]) =>
        outputPrompts.some((p) => p.mode === "writing" && p.id === id) &&
        record(draft) &&
        Object.keys(draft).length === 2 &&
        typeof draft.text === "string" &&
        validTimestamp(draft.updatedAt),
    )
  );
}
function initialPractice(): Pick<
  UserProgress,
  | "grammarStats"
  | "examAttempts"
  | "dailyGrammarCounts"
  | "outputDrafts"
  | "dailyOutputCounts"
> {
  return {
    dailyGrammarCounts: {},
    outputDrafts: {},
    dailyOutputCounts: {},
    grammarStats: { attempted: 0, correct: 0 },
    examAttempts: [],
  };
}
export function parse(json: string): {
  progress: UserProgress;
  migrated: boolean;
} {
  const data = JSON.parse(json);
  // Preserve task history from the original 30 and 60 minute plans.
  if (data?.version === 1 && (data.dailyGoal === 30 || data.dailyGoal === 60))
    data.dailyGoal = 45;
  if (
    ![1, 2, 3].includes(data?.version) ||
    !validDate(data.startDate) ||
    !goals.includes(data.dailyGoal) ||
    !data.completed ||
    typeof data.completed !== "object" ||
    Array.isArray(data.completed)
  )
    throw Error("Invalid or unsupported study data");
  for (const [date, ids] of Object.entries(data.completed)) {
    if (
      !validDate(date) ||
      !Array.isArray(ids) ||
      new Set(ids).size !== ids.length ||
      !ids.every((id) => taskIds.includes(id))
    )
      throw Error("Invalid task history");
  }

  const {
    newCardsPerDay = 20,
    dailyNewCounts = {},
    dailyNewExtras = {},
  } = data;
  if (
    !newCardLimits.includes(newCardsPerDay) ||
    [dailyNewCounts, dailyNewExtras].some(
      (map) =>
        !record(map) ||
        Object.entries(map).some(([date, n]) => !validDate(date) || !count(n)),
    )
  )
    throw Error("Invalid new-card settings");
  const review = data.version === 1 ? initialReview() : data;
  const { schedules, customCards, dailyReviewCounts, gates } = review;
  if (
    !record(schedules) ||
    !Array.isArray(customCards) ||
    !record(dailyReviewCounts) ||
    !record(gates)
  )
    throw Error("Invalid review data");
  const ids = new Set(vocabIds);
  for (const c of customCards) {
    if (
      !c ||
      typeof c.id !== "string" ||
      !c.id.trim() ||
      c.id in Object.prototype ||
      ids.has(c.id) ||
      c.isCustom !== true ||
      !["A1", "A2", "B1", "B2"].includes(c.level) ||
      !parts.includes(c.partOfSpeech) ||
      (c.caseHint !== undefined &&
        (!["verb", "phrase"].includes(c.partOfSpeech) ||
          !["+ Dat.", "+ Akk."].includes(c.caseHint))) ||
      (c.partOfSpeech === "noun"
        ? !["der", "die", "das"].includes(c.gender)
        : c.gender !== null) ||
      ![c.german, c.english].every((v) => typeof v === "string" && v.trim()) ||
      ![c.exampleDe, c.exampleEn].every((v) => typeof v === "string") ||
      (c.plural !== undefined && typeof c.plural !== "string")
    )
      throw Error("Invalid custom card");
    ids.add(c.id);
  }
  for (const [id, s] of Object.entries(schedules)) {
    if (
      !ids.has(id) ||
      !record(s) ||
      s.cardId !== id ||
      !count(s.repetitions) ||
      !count(s.intervalDays) ||
      typeof s.easeFactor !== "number" ||
      !Number.isFinite(s.easeFactor) ||
      s.easeFactor < 1.3 ||
      !validDate(s.dueDate) ||
      (s.lastReviewed !== undefined && !validDate(s.lastReviewed))
    )
      throw Error("Invalid schedule");
  }
  if (
    Object.entries(dailyReviewCounts).some(
      ([date, n]) => !validDate(date) || !count(n),
    ) ||
    Object.entries(gates).some(
      ([id, v]) => !/^([AB][12])-\d+$/.test(id) || typeof v !== "boolean",
    )
  )
    throw Error("Invalid review or gate history");

  const { outputDrafts = {}, dailyOutputCounts = {} } = data;
  if (!dailyCounts(dailyOutputCounts))
    throw Error("Invalid output practice counts");
  if (!validDrafts(outputDrafts)) throw Error("Invalid output draft");
  const practice = data.version === 3 ? data : initialPractice();
  const { grammarStats, examAttempts, dailyGrammarCounts = {} } = practice;
  if (!dailyCounts(dailyGrammarCounts))
    throw Error("Invalid daily grammar counts");
  if (
    !record(grammarStats) ||
    Object.keys(grammarStats).length !== 2 ||
    !count(grammarStats.attempted) ||
    !count(grammarStats.correct) ||
    grammarStats.correct > grammarStats.attempted
  )
    throw Error("Invalid grammar statistics");
  if (
    !Array.isArray(examAttempts) ||
    examAttempts.some(
      (a) =>
        !record(a) ||
        Object.keys(a).some(
          key => !["id", "level", "source", "passed", "module", "date", "score"].includes(key),
        ) ||
        (("level" in a || "source" in a || "passed" in a) &&
          ((a.level !== "A1" && a.level !== "A2" && a.level !== "B1" && a.level !== "B2") ||
            (a.source !== "mock" && a.source !== "manual") ||
            typeof a.score !== "number" ||
            a.passed !== (a.score >= 60))) ||
        !examModules.some((m) => m === a.module) ||
        !validDate(a.date) ||
        !count(a.score) ||
        a.score > 100,
    )
  )
    throw Error("Invalid exam attempts");
  if (data.restoredAt !== undefined && (!validTimestamp(data.restoredAt) || !validTimestamp(data.updatedAt) || data.restoredAt > data.updatedAt))
    throw Error("Invalid restore timestamp");
  if (data.updatedAt !== undefined && !validTimestamp(data.updatedAt))
    throw Error("Invalid progress timestamp");
  const { dailyDictationCounts = {}, shadowingCounts = {}, dailyListeningCounts = {}, completedPassageIds = [] } = data;
  if (
    !validShadowingCounts(shadowingCounts) ||
    !dailyCounts(dailyDictationCounts) ||
    !dailyCounts(dailyListeningCounts) ||
    !Array.isArray(completedPassageIds) ||
    new Set(completedPassageIds).size !== completedPassageIds.length ||
    !completedPassageIds.every(
      (id) =>
        typeof id === "string" &&
        /^(?:[ab][12]-studio-0[1-6]|studio-ai-[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/.test(
          id,
        ),
    )
  )
    throw Error("Invalid reading and listening history");
  const { completedLessonIds = [], lastLessonId = null } = data;
  const validLesson = (id: unknown) =>
    typeof id === "string" && /^[ab][12]-(0[1-9]|1[0-2])$/.test(id);
  if (
    !Array.isArray(completedLessonIds) ||
    !completedLessonIds.every(validLesson) ||
    new Set(completedLessonIds).size !== completedLessonIds.length ||
    (lastLessonId !== null && !validLesson(lastLessonId))
  )
    throw Error("Invalid course progress");
  const { completedMissionIds = [] } = data;
  if (
    !Array.isArray(completedMissionIds) ||
    new Set(completedMissionIds).size !== completedMissionIds.length ||
    !completedMissionIds.every((id) => typeof id === "string" && findMission(id))
  )
    throw Error("Invalid voice mission history");
  const mistakes = notebook.parse(data.mistakes === undefined ? [] : data.mistakes);
  let migrated =
    data.completedMissionIds === undefined ||
    data.mistakes === undefined ||
    data.completedPassageIds === undefined ||
    data.dailyListeningCounts === undefined ||
    data.dailyDictationCounts === undefined ||
    data.shadowingCounts === undefined ||
    data.completedLessonIds === undefined ||
    data.lastLessonId === undefined ||
    data.outputDrafts === undefined ||
    data.dailyOutputCounts === undefined ||
    data.newCardsPerDay === undefined ||
    data.dailyNewCounts === undefined ||
    data.dailyNewExtras === undefined ||
    data.dailyGrammarCounts === undefined ||
    data.version !== 3 ||
    data.updatedAt === undefined;
  const attemptIds = new Set<string>();
  for (const attempt of examAttempts) {
    if (!("level" in attempt)) {
      Object.assign(attempt, { level: "B2", source: "manual", passed: attempt.score >= 60 });
      migrated = true;
    }
    if (!("id" in attempt)) {
      attempt.id = crypto.randomUUID();
      migrated = true;
    }
    if (
      typeof attempt.id !== "string" ||
      !attempt.id.trim() ||
      attemptIds.has(attempt.id)
    )
      throw Error("Invalid or duplicate exam attempt ID");
    attemptIds.add(attempt.id);
  }
  return {
    migrated,
    progress: {
      version: 3,
      completedMissionIds,
      mistakes,
      completedLessonIds,
      completedPassageIds,
      dailyListeningCounts,
      dailyDictationCounts,
      shadowingCounts,
      lastLessonId,
      ...(data.restoredAt ? { restoredAt: data.restoredAt } : {}),
      updatedAt: data.updatedAt ?? epoch,
      grammarStats: {
        correct: grammarStats.correct,
        attempted: grammarStats.attempted,
      },
      examAttempts,
      dailyGrammarCounts,
      outputDrafts,
      dailyOutputCounts,
      schedules: review.schedules,
      customCards,
      dailyReviewCounts: review.dailyReviewCounts,
      gates: review.gates,
      startDate: data.startDate,
      dailyGoal: data.dailyGoal,
      newCardsPerDay,
      dailyNewCounts,
      dailyNewExtras,
      completed: data.completed,
    },
  };
}
export function saveProgress(progress: UserProgress) {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
export function loadProgress(today = localDate(), warn?: (message: string) => void): UserProgress {
  const seed: UserProgress = {
    version: 3,
    updatedAt: epoch,
    completedMissionIds: [],
    mistakes: [],
    completedLessonIds: [],
    completedPassageIds: [],
    dailyListeningCounts: {},
    dailyDictationCounts: {},
    shadowingCounts: {},
    lastLessonId: null,
    ...initialPractice(),
    ...initialReview(),
    startDate: today,
    dailyGoal: 120,
    newCardsPerDay: 20,
    dailyNewCounts: {},
    dailyNewExtras: {},
    completed: {},
  };
  if (typeof window !== "undefined") {
    try {
      const json = window.localStorage.getItem(key);
      if (json !== null) {
        const { progress, migrated } = parse(json);
        if (migrated && !saveProgress(progress)) warn?.("Could not store migrated progress. Export a backup before leaving.");
        return progress;
      }
      if (!saveProgress(seed)) warn?.("Storage unavailable. Export a backup before leaving.");
    } catch {
      // Keep a damaged snapshot recoverable before a new edit replaces it.
      try {
        const raw = window.localStorage.getItem(key);
        if (raw !== null) window.localStorage.setItem(key + ".damaged", raw);
        warn?.("Couldn’t read saved progress. A copy was kept on this device. Restore a valid backup in Settings.");
      } catch {
        warn?.("Device storage unavailable. Export a backup before leaving.");
      }
      return seed;
    }
  }
  return seed;
}
export function exportProgressJson(progress = loadProgress()) {
  return JSON.stringify(parse(JSON.stringify(progress)).progress, null, 2);
}
export function importProgressJson(json: string) {
  const { progress } = parse(json);
  const current = window.localStorage.getItem(key);
  let previous = 0;
  if (current) {
    try {
      previous = Date.parse(parse(current).progress.updatedAt);
    } catch {
      // A valid backup can replace a damaged cache.
    }
  }
  progress.restoredAt = progress.updatedAt = new Date(Math.max(Date.now(), previous + 1)).toISOString();
  if (!saveProgress(progress)) throw Error("Could not save study data");
  window.dispatchEvent(new Event("study-import"));
  return progress;
}
