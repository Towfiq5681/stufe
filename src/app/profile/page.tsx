"use client";
import "./profile.css";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  Cloud,
  Download,
  LogOut,
  Pencil,
  RefreshCw,
  SlidersHorizontal,
  Layers,
  ChevronDown,
} from "lucide-react";
import { useProgress } from "@/lib/use-progress";
import { currentKey } from "@/lib/storage";
import { supabase, isCloudConfigured } from "@/lib/supabase";
import { studyStats } from "@/lib/study-analytics";
import {
  getCurrentDay,
  getDaysUntilStart,
  getStageForDay,
} from "@/lib/curriculum-plan";
import { goals } from "@/types/learning";
import { StudyLink as Link, useOnline } from "@/components/OfflineSupport";
import { Switch } from "@/components/SegmentedControl";
import ThemeToggle from "@/components/ThemeToggle";
import BackupControls from "@/components/BackupControls";
import { exportAnki } from "@/lib/export-import";
import { useVoiceSession } from "@/components/VoiceSession";
import { syncLabels } from "@/lib/cloud-sync";

function preference(key: string) {
  try {
    return localStorage.getItem(currentKey() + "." + key) || "";
  } catch {
    return "";
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(currentKey() + "." + key, value);
    return true;
  } catch {
    return false;
  }
}
export default function Profile() {
  const { state } = useProgress();
  return (
    <div className="profile-page">
      <h1>Profile &amp; account</h1>
      {state ? (
        <Hub key={currentKey()} {...state} />
      ) : (
        <p role="status">Loading profile…</p>
      )}
    </div>
  );
}
function Hub({
  today,
  progress,
}: NonNullable<ReturnType<typeof useProgress>["state"]>) {
  const {
    userEmail,
    displayName,
    syncNow,
    syncState,
    unsaved,
    lastSync,
    update,
  } = useProgress();
  const { language, setLanguage, auto, setAuto } = useVoiceSession();
  const online = useOnline();
  const [name, setName] = useState(
    () => preference("pendingName") || displayName || preference("name"),
  );
  const [draft, edit] = useState<string | null>(null);
  const [notice, say] = useState("");
  const [busy, working] = useState(false);
  const [confirm, ask] = useState(false);
  const [dataNote, report] = useState("");
  const [date, setDate] = useState(
    () => preference("examDate") || "2027-10-30",
  );
  const learner = name || userEmail?.split("@")[0] || "Local learner";
  const initials =
    learner
      .split(/[\s._+-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => Array.from(w)[0])
      .join("")
      .toUpperCase() || "S";
  const days = getDaysUntilStart(date, today);
  const stage = getStageForDay(getCurrentDay(progress.startDate, today)).level;
  const stats = studyStats(progress);
  const status = !online
    ? unsaved
      ? "Offline · Storage unavailable"
      : "Offline — saved locally"
    : userEmail
      ? syncLabels[syncState]
      : "Local mode";
  async function storeName() {
    const value = draft?.trim();
    if (!value) return;
    const key = currentKey();
    working(true);
    let remote = false;
    try {
      if (userEmail && supabase && online) {
        const { error } = await supabase.auth.updateUser({
          data: { display_name: value },
        });
        remote = !error;
      }
    } catch {
    } finally {
      working(false);
    }
    if (key !== currentKey()) return;
    const local = save("name", value);
    if (userEmail) save("pendingName", remote ? "" : value);
    if (!local && !remote) {
      say("Couldn’t save this name. Try again.");
      return;
    }
    setName(value);
    edit(null);
    say(
      userEmail && !remote
        ? "Saved on this device only. Save again when connected to update your account."
        : "Display name saved.",
    );
  }
  async function logout() {
    if (!supabase) return;
    working(true);
    try {
      if (syncState === "syncing") await syncNow();
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) throw error;
    } catch {
      say("Couldn’t sign out. Check your connection and try again.");
    } finally {
      working(false);
    }
  }
  return (
    <>
      <section className="panel identity">
        <div className="identity-line">
          <div className="monogram" aria-hidden>
            {initials}
          </div>
          <div className="person">
            <div className="name-line">
              <h2 className="truncate" title={learner}>
                {learner}
              </h2>
              <button
                aria-label="Edit display name"
                onClick={() => {
                  edit(name);
                  say("");
                }}
              >
                <Pencil size={16} />
              </button>
            </div>
            <p className="truncate" title={userEmail ?? undefined}>
              {userEmail || "Studying on this device"}
            </p>
          </div>
          <div className="cloud-state">
            <span role="status" data-sync={online ? syncState : "local"}>
              <Cloud size={16} />
              {status}
            </span>
            {userEmail && (
              <small>
                {lastSync
                  ? "Last synced " +
                    new Date(lastSync).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })
                  : "No successful sync yet"}
              </small>
            )}
          </div>
          {userEmail && (
            <button
              className="profile-action"
              disabled={!online || syncState === "syncing" || busy}
              onClick={() => void syncNow()}
            >
              <RefreshCw size={15} />
              Sync now
            </button>
          )}
        </div>
        {draft !== null && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void storeName();
            }}
          >
            <label>
              Display name
              <input
                autoFocus
                value={draft}
                required
                maxLength={60}
                autoComplete="nickname"
                onChange={(e) => edit(e.target.value)}
              />
            </label>
            <button className="profile-action" disabled={!draft.trim() || busy}>
              Save
            </button>
            <button type="button" disabled={busy} onClick={() => edit(null)}>
              Cancel
            </button>
          </form>
        )}
        {notice && <p role="status">{notice}</p>}
        {unsaved && (
          <p role="alert">
            Browser storage unavailable. Back up your progress before leaving.
          </p>
        )}
        {!userEmail && isCloudConfigured && online && (
          <Link className="sync-link" href="/login">
            Sign in to sync across devices <ArrowRight size={16} />
          </Link>
        )}
        <dl className="snapshot">
          <div>
            <dt>
              <Layers />
              Current stage
            </dt>
            <dd>{stage}</dd>
          </div>
          <div>
            <dt>
              <ChartNoAxesCombined />
              B2 readiness
            </dt>
            <dd>{stats.score}%</dd>
          </div>
          <div>
            <dt>
              <BookOpen />
              Lessons
            </dt>
            <dd>
              {progress.completedLessonIds.length} <span>/ 48</span>
            </dd>
          </div>
          <div>
            <dt>
              <CalendarDays />
              Exam countdown
            </dt>
            <dd>
              {days ? (
                <>
                  {days} <span>{days === 1 ? "day" : "days"}</span>
                </>
              ) : date === today ? (
                "Today"
              ) : (
                "Past"
              )}
            </dd>
          </div>
        </dl>
      </section>
      <section className="panel settings-list">
        <h2>
          <SlidersHorizontal size={19} />
          Study preferences
        </h2>
        <div>
          <span>
            Daily goal <small>Minutes per day</small>
          </span>
          <Switch
            label="Daily goal in minutes"
            items={goals}
            value={progress.dailyGoal}
            change={(goal) => update((p) => ({ ...p, dailyGoal: goal }))}
          />
        </div>
        <div>
          <label htmlFor="exam-date">Target exam date</label>
          <input
            id="exam-date"
            type="date"
            required
            value={date}
            onChange={(e) => {
              const v = e.target.value;
              if (!v || !e.target.validity.valid) return;
              setDate(v);
              if (!save("examDate", v))
                say("The exam date could not be stored on this device.");
            }}
          />
        </div>
        <div>
          <span>Appearance</span>
          <ThemeToggle />
        </div>
        <div>
          <span>AI tutor language</span>
          <Switch
            label="AI tutor language"
            items={["de", "en"] as const}
            value={language}
            change={setLanguage}
            caption={(v) => (v === "de" ? "Deutsch only" : "English")}
          />
        </div>
        <div>
          <label htmlFor="speak-replies">
            Auto-speak tutor replies
            <small>Read chat responses aloud on this device</small>
          </label>
          <input
            id="speak-replies"
            type="checkbox"
            role="switch"
            checked={auto}
            onChange={(e) => setAuto(e.target.checked)}
          />
        </div>
      </section>
      <details className="panel profile-data">
        <summary>
          <Download size={19} />
          Data &amp; backup
          <ChevronDown size={18} />
        </summary>
        <BackupControls
          progress={progress}
          restored={() => report("Backup restored.")}
        />
        <button
          className="anki-download"
          onClick={async () => {
            try {
              const { vocabSeed } = await import("@/data/vocab-seed");
              exportAnki([...progress.customCards, ...vocabSeed]);
              report("All vocabulary exported.");
            } catch {
              report("Couldn’t load the full deck. Reconnect and retry.");
            }
          }}
        >
          <Download size={16} />
          Export Anki (.tsv)
        </button>
        {dataNote && <p role="status">{dataNote}</p>}
      </details>
      {userEmail && (
        <div className="logout-actions">
          {confirm ? (
            <>
              <span>Sign out on this device?</span>
              <button onClick={() => ask(false)} disabled={busy}>
                Cancel
              </button>
              <button className="danger" disabled={busy} onClick={logout}>
                Confirm sign out
              </button>
            </>
          ) : (
            <button onClick={() => ask(true)}>
              <LogOut size={16} />
              Sign out
            </button>
          )}
        </div>
      )}
    </>
  );
}
