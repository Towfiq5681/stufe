import { mergeMistakes } from "./mistakes";
import { supabase } from "./supabase";
import { currentKey, epoch, hasHistory, parse } from "./storage";
import type { UserProgress } from "@/types/learning";

export type SyncState = "local" | "syncing" | "synced" | "error";
export const syncLabels = {
  local: "Local only",
  syncing: "Syncing…",
  synced: "Synced",
  error: "Sync error",
};

// Postgres JSONB can reorder object keys.
function canonical(value: unknown) {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(
          Object.keys(v)
            .sort()
            .map((k) => [k, v[k]]),
        )
      : v,
  );
}

export function nextStamp(previous: string) {
  return new Date(Math.max(Date.now(), Date.parse(previous) + 1)).toISOString();
}
export function sameProgress(a: UserProgress, b: UserProgress) {
  return (
    canonical({ ...a, updatedAt: null }) ===
    canonical({ ...b, updatedAt: null })
  );
}
// A newer whole-row timestamp can reflect an unrelated task. Compare each
// prompt separately. An intentional clear has its own timestamp and empty text.
export function mergeStudyHistory(base: UserProgress, other: UserProgress) {
  // A restore starts a new history. Never union discarded entries back into it.
  if (base.restoredAt !== other.restoredAt)
    return (base.restoredAt ?? epoch) > (other.restoredAt ?? epoch)
      ? base
      : other;
  const drafts = { ...base.outputDrafts };
  const mistakes = mergeMistakes(base.mistakes, other.mistakes);
  let changed = mistakes !== base.mistakes;
  for (const [id, draft] of Object.entries(other.outputDrafts)) {
    if (!drafts[id] || draft.updatedAt > drafts[id].updatedAt) {
      drafts[id] = draft;
      changed = true;
    }
  }
  // Completion is additive, even when a different device last edited a draft.
  const completed = new Set([
    ...base.completedLessonIds,
    ...other.completedLessonIds,
  ]);
  const missions = new Set([
    ...base.completedMissionIds,
    ...other.completedMissionIds,
  ]);
  const passages = new Set([
    ...base.completedPassageIds,
    ...other.completedPassageIds,
  ]);
  const shadowingCounts = { ...base.shadowingCounts };
  for (const [line, count] of Object.entries(other.shadowingCounts)) {
    if ((shadowingCounts[line] ?? 0) < count) {
      shadowingCounts[line] = count;
      changed = true;
    }
  }
  const dailyDictationCounts = { ...base.dailyDictationCounts };
  for (const [date, count] of Object.entries(other.dailyDictationCounts)) {
    if ((dailyDictationCounts[date] ?? 0) < count) {
      dailyDictationCounts[date] = count;
      changed = true;
    }
  }
  const dailyListeningCounts = { ...base.dailyListeningCounts };
  for (const [date, count] of Object.entries(other.dailyListeningCounts)) {
    if ((dailyListeningCounts[date] ?? 0) < count) {
      dailyListeningCounts[date] = count;
      changed = true;
    }
  }
  if (
    missions.size === base.completedMissionIds.length &&
    passages.size === base.completedPassageIds.length &&
    completed.size === base.completedLessonIds.length &&
    !changed
  )
    return base;
  return {
    ...base,
    mistakes,
    dailyDictationCounts,
    dailyListeningCounts,
    shadowingCounts,
    completedMissionIds: [...missions].sort(),
    completedPassageIds: [...passages].sort(),
    outputDrafts: drafts,
    completedLessonIds: [...completed].sort(),
  };
}
export async function reconcile(
  userId: string,
  local: UserProgress,
  signal: AbortSignal,
  retry = true,
): Promise<{ progress: UserProgress; notice: string }> {
  if (!supabase) throw Error("Cloud unavailable");
  const key = currentKey();
  const { data, error } = await supabase
    .from("user_progress")
    .select("payload, updated_at")
    .eq("user_id", userId)
    .abortSignal(signal)
    .maybeSingle();
  signal.throwIfAborted();
  if (error) throw error;
  let notice = "";
  let progress = local;
  if (data) {
    const remote = parse(JSON.stringify(data.payload)).progress;
    remote.updatedAt = new Date(data.updated_at).toISOString();

    const remoteWins =
      local.restoredAt !== remote.restoredAt
        ? (remote.restoredAt ?? epoch) > (local.restoredAt ?? epoch)
        : !hasHistory(local) || remote.updatedAt > local.updatedAt;
    if (sameProgress(local, remote))
      return { progress: remoteWins ? remote : local, notice };
    if (hasHistory(local) && hasHistory(remote)) {
      let last: string | null = null;
      try {
        last = localStorage.getItem(key + ".synced");
      } catch {
        /* Storage denied. */
      }
      if (last !== remote.updatedAt && last !== local.updatedAt) {
        try {
          localStorage.setItem(
            key + ".backup",
            JSON.stringify(remoteWins ? local : remote),
          );
          notice = remoteWins
            ? "Loaded the latest cloud progress. Your device copy was backed up."
            : "Kept newer device progress. The previous cloud copy was backed up.";
        } catch {
          notice =
            "Kept the newer progress. Browser storage was too full for a backup.";
        }
      }
    }

    const base = remoteWins ? remote : local;
    progress = mergeStudyHistory(base, remoteWins ? local : remote);
    if (progress === remote || sameProgress(progress, remote))
      return { progress, notice };
    if (progress !== base || local.updatedAt === remote.updatedAt)
      progress = { ...progress, updatedAt: nextStamp(base.updatedAt) };
  }
  if (progress.updatedAt === epoch)
    progress = { ...progress, updatedAt: nextStamp(epoch) };
  signal.throwIfAborted();
  // Compare-and-swap: a restore or another device may have written after SELECT.
  const table = supabase.from("user_progress");
  const row = { payload: progress, updated_at: progress.updatedAt };
  const write = data
    ? table.update(row).eq("user_id", userId).eq("updated_at", data.updated_at)
    : table.insert({ user_id: userId, ...row });
  const result = await write
    .select("updated_at")
    .abortSignal(signal)
    .maybeSingle();
  signal.throwIfAborted();
  if (result.error && result.error.code !== "23505") throw result.error;
  if (!result.data) {
    if (retry) return reconcile(userId, local, signal, false);
    throw Error("Progress changed on another device. Sync again.");
  }
  return { progress, notice };
}
