"use client";
import { useSyncExternalStore } from "react";
import type { UserProgress } from "@/types/learning";
import { configureTimers, startDailyTimers } from "./daily-timers";
import { localDate } from "./curriculum-plan";
import {
  currentKey,
  loadProgress,
  saveProgress,
  selectCache,
  parse,
} from "./storage";
import { supabase } from "./supabase";
import {
  mergeStudyHistory,
  nextStamp,
  sameProgress,
  reconcile,
  type SyncState,
} from "./cloud-sync";

type Snapshot = {
  state: { today: string; progress: UserProgress } | null;
  unsaved: boolean;
  syncState: SyncState;
  userEmail: string | null;
  displayName: string;
  lastSync: number | null;
  notice: string;
};
const initial: Snapshot = {
  state: null,
  unsaved: false,
  syncState: "local",
  userEmail: null,
  displayName: "",
  lastSync: null,
  notice: "",
};
let snapshot = initial;
let revision = 0;
const listeners = new Set<() => void>();
function publish(patch: Partial<Snapshot>) {
  if (patch.state && patch.state.progress !== snapshot.state?.progress)
    revision++;
  snapshot = { ...snapshot, ...patch };
  listeners.forEach((fn) => fn());
}
let account: string | undefined;
let pending: ReturnType<typeof setTimeout> | undefined;
let request: AbortController | undefined;
function cancel() {
  clearTimeout(pending);
  request?.abort();
}
async function flushName(id: string) {
  if (!supabase) return;
  const key = currentKey() + ".pendingName";
  let name: string | null;
  try {
    name = localStorage.getItem(key);
  } catch {
    return;
  }
  if (!name?.trim() || name.length > 60) return;
  const { data } = await supabase.auth.getSession();
  if (account !== id || data.session?.user.id !== id) return;
  const { error } = await supabase.auth.updateUser({
    data: { display_name: name },
  });
  if (error) throw error;
  if (localStorage.getItem(key) === name) localStorage.removeItem(key);
}

export async function syncNow() {
  cancel();
  const id = account;
  const local = snapshot.state?.progress;
  if (!id || !local) return;
  if (!navigator.onLine) return publish({ syncState: "local" });
  const controller = new AbortController();
  request = controller;
  const started = revision;
  const stale = () =>
    controller.signal.aborted ||
    started !== revision ||
    id !== account ||
    controller !== request;
  publish({ syncState: "syncing" });
  try {
    const { progress, notice } = await reconcile(id, local, controller.signal);
    if (stale()) return;
    const unsaved =
      (progress !== local || snapshot.unsaved) && !saveProgress(progress);
    const lastSync = Date.now();
    publish({
      lastSync,
      state: { today: localDate(), progress },
      unsaved,
      syncState: "synced",
      notice: notice || snapshot.notice,
    });
    if (!unsaved) {
      try {
        localStorage.setItem(currentKey() + ".lastSync", String(lastSync));
        localStorage.setItem(currentKey() + ".synced", progress.updatedAt);
      } catch {
        /* The cloud save already succeeded. */
      }
    }
    try {
      await flushName(id);
    } catch {
      if (account === id)
        publish({
          notice:
            "Display name saved locally. Sync again to update your account.",
        });
    }
  } catch {
    if (!stale()) publish({ syncState: "error" });
  }
}
function debounce() {
  if (!account) return;
  cancel();
  if (!navigator.onLine) return publish({ syncState: "local" });
  publish({ syncState: "syncing" });
  pending = setTimeout(syncNow, 800);
}
function update(
  change:
    UserProgress | ((current: UserProgress, stamp: string) => UserProgress),
) {
  const current = snapshot.state?.progress;
  if (!current) return;
  const updatedAt = nextStamp(current.updatedAt);
  const next =
    typeof change === "function" ? change(current, updatedAt) : change;
  if (next === current || sameProgress(current, next)) return;
  commit({ ...next, updatedAt });
}
function commit(progress: UserProgress) {
  const unsaved = !saveProgress(progress);
  publish({ state: { today: localDate(), progress }, unsaved });
  debounce();
}
function read() {
  publish({
    state: { today: localDate(), progress: loadProgress() },
    unsaved: false,
  });
}
export function startProgress() {
  const stopTimers = startDailyTimers((id, date) => {
    const progress = snapshot.state?.progress;
    if (!progress) return;
    const ids = progress.completed[date] ?? [];
    if (!ids.includes(id))
      update({
        ...progress,
        completed: { ...progress.completed, [date]: [...ids, id] },
      });
  });
  const unsubscribeTimers = subscribe(() => {
    const state = snapshot.state;
    if (state)
      configureTimers(currentKey(), state.today, state.progress.dailyGoal);
  });
  function session(id?: string, email?: string, displayName = "") {
    cancel();
    account = id;
    let notice = selectCache(id);
    let unsaved = false;
    const progress = loadProgress(localDate(), (message) => {
      notice = message;
      unsaved = true;
    });
    let lastSync = null;
    try {
      lastSync =
        Number(localStorage.getItem(currentKey() + ".lastSync")) || null;
    } catch {}
    publish({
      state: { today: localDate(), progress },
      unsaved,
      userEmail: email ?? null,
      displayName,
      lastSync,
      notice: notice ?? "",
      syncState: id ? "syncing" : "local",
    });
    if (id) {
      clearTimeout(pending);
      pending = setTimeout(syncNow, 0);
    }
  }
  let initialized = false;
  const auth = supabase?.auth.onAuthStateChange((_event, s) => {
    const name = s?.user.user_metadata?.display_name;
    const displayName = typeof name === "string" ? name : "";
    if (!initialized || s?.user.id !== account) {
      initialized = true;
      session(s?.user.id, s?.user.email, displayName);
    } else if (
      s?.user.email &&
      (s.user.email !== snapshot.userEmail ||
        displayName !== snapshot.displayName)
    )
      publish({ userEmail: s.user.email, displayName });
  });
  if (!supabase) session();
  function storage(e: StorageEvent) {
    const current = snapshot.state?.progress;
    if (!current || e.key !== currentKey() || !e.newValue) return;
    let incoming: UserProgress;
    try {
      if (localStorage.getItem(e.key) !== e.newValue) return;
      incoming = parse(e.newValue).progress;
    } catch {
      return;
    }
    // A delayed peer must not roll back the cache, even on reload.
    const sameHistory = incoming.restoredAt === current.restoredAt;
    if (
      sameHistory
        ? incoming.updatedAt < current.updatedAt
        : (incoming.restoredAt ?? "") < (current.restoredAt ?? "")
    ) {
      saveProgress(current);
      return;
    }
    if (sameHistory && incoming.updatedAt === current.updatedAt) return;
    const merged = mergeStudyHistory(incoming, current);
    if (merged !== incoming) {
      commit({ ...merged, updatedAt: nextStamp(incoming.updatedAt) });
      return;
    }
    // The originating tab owns its upload. Never echo a synced snapshot.
    cancel();
    publish({
      state: { today: localDate(), progress: incoming },
      unsaved: false,
      syncState: account ? "synced" : "local",
    });
  }
  function imported() {
    cancel();
    read();
    debounce();
  }
  function tick() {
    const today = localDate();
    if (snapshot.state && snapshot.state.today !== today)
      publish({ state: { ...snapshot.state, today } });
  }
  function focus() {
    tick();
    if (account && snapshot.syncState !== "syncing") void syncNow();
  }
  let timer: ReturnType<typeof setTimeout>;
  function scheduleMidnight() {
    clearTimeout(timer);
    tick();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    timer = setTimeout(
      scheduleMidnight,
      Math.max(1, midnight.getTime() - Date.now()),
    );
  }
  scheduleMidnight();
  document.addEventListener("visibilitychange", scheduleMidnight);
  window.addEventListener("focus", focus);
  window.addEventListener("online", syncNow);
  window.addEventListener("storage", storage);
  window.addEventListener("study-import", imported);
  return () => {
    cancel();
    auth?.data.subscription.unsubscribe();
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", scheduleMidnight);
    unsubscribeTimers();
    stopTimers();
    window.removeEventListener("focus", focus);
    window.removeEventListener("online", syncNow);
    window.removeEventListener("storage", storage);
    window.removeEventListener("study-import", imported);
  };
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function useProgress() {
  const value = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => initial,
  );
  return {
    ...value,
    update,
    syncNow,
    dismissNotice: () => publish({ notice: "" }),
  };
}
