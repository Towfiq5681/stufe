"use client";
import { useSyncExternalStore } from "react";
import type { DailyTask, UserProgress } from "@/types/learning";
import { getTodayTasks, localDate, taskIds } from "./curriculum-plan";

type TaskId = DailyTask["id"];
type Timer = { deadline: number | null; remainingMs: number };
// Only started timers need a record. Idle rows always use the current goal.
type Timers = Partial<Record<TaskId, Timer>>;
const empty: Timers = {};
let timers = empty;
let storageKey = "";
let day = "";
let goal: UserProgress["dailyGoal"] | undefined;
let wake: ReturnType<typeof setTimeout> | undefined;
let complete: ((id: TaskId, date: string) => void) | undefined;
const listeners = new Set<() => void>();

function restore(key: string): Timers {
  const restored: Timers = {};
  try {
    const stored = JSON.parse(sessionStorage.getItem(key) ?? "{}");
    let running = false;
    for (const id of taskIds) {
      const t = stored?.[id];
      if (!t || !Number.isFinite(t.remainingMs) || t.remainingMs < 0) continue;
      const active = !running && Number.isFinite(t.deadline) && t.deadline > 0;
      restored[id] = {
        deadline: active ? t.deadline : null,
        remainingMs: t.remainingMs,
      };
      if (active) running = true;
    }
  } catch {
    /* A blocked or invalid cache starts with idle timers. */
  }
  return restored;
}

function persist() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(timers));
  } catch {
    /* The in-memory timers still work when storage is blocked. */
  }
}

function refresh(
  action?: { id: TaskId; kind: "toggle" | "reset" },
  save = false,
) {
  clearTimeout(wake);
  if (!goal) return;
  const now = Date.now();
  const next = { ...timers };
  let finished: TaskId | undefined;
  let delay = 0;
  for (const task of getTodayTasks(goal)) {
    const id = task.id;
    const total = task.minutes * 60000;
    const old = timers[id];
    const selected = action?.id === id;
    const deadline = old?.deadline;
    let active = deadline != null;
    let left =
      deadline != null
        ? Math.max(0, deadline - now)
        : (old?.remainingMs ?? total);
    if (active && left === 0) {
      active = false;
      finished = id;
      save = true;
    }
    // Rebase a shortened goal once, without adding time to a running timer.
    if (left > total) {
      left = total;
      save = true;
    }
    if (selected && action.kind === "reset") {
      delete next[id];
      continue;
    }
    if (action?.kind === "toggle") {
      if (selected && !active && left === 0) left = total;
      active = selected && !active;
    }
    if (!old && !selected) continue;
    next[id] = { remainingMs: left, deadline: active ? now + left : null };
    if (active) delay = document.hidden ? left : left % 1000 || 1000;
  }
  timers = next;
  if (action || save) persist();
  listeners.forEach((fn) => fn());
  // A wakeup only redraws the clock. The absolute deadline determines elapsed time.
  if (delay) wake = setTimeout(() => refresh(), delay);
  if (finished && localDate() === day) complete?.(finished, day);
}

export function configureTimers(
  accountKey: string,
  date: string,
  dailyGoal: UserProgress["dailyGoal"],
) {
  const key = accountKey + ".focus." + date;
  if (storageKey === key && goal === dailyGoal) return;
  if (storageKey !== key) timers = restore(key);
  storageKey = key;
  day = date;
  goal = dailyGoal;
  refresh();
}

export function startDailyTimers(
  onComplete: (id: TaskId, date: string) => void,
) {
  complete = onComplete;
  const resume = () => refresh();
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pageshow", resume);
  window.addEventListener("focus", resume);
  return () => {
    clearTimeout(wake);
    document.removeEventListener("visibilitychange", resume);
    window.removeEventListener("pageshow", resume);
    window.removeEventListener("focus", resume);
    complete = undefined;
    goal = undefined;
  };
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function useDailyTimers() {
  return useSyncExternalStore(
    subscribe,
    () => timers,
    () => empty,
  );
}
export function timerAction(id: TaskId, kind: "toggle" | "reset") {
  if (day === localDate()) refresh({ id, kind });
}
export function clockLabel(ms: number) {
  const seconds = Math.ceil(ms / 1000);
  return [Math.floor(seconds / 60), seconds % 60]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}
