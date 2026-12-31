"use client";
import TouchButton from "@/components/TouchButton";
import SpotlightCard from "./SpotlightCard";
import BackupControls from "./BackupControls";
import StudyLinks from "./StudyLinks";
import { examLink } from "@/data/lessons/pipeline";
import { examResults } from "@/lib/exam-results";
import { StudyLink as Link } from "./OfflineSupport";
import type { course } from "@/data/lessons";
import { ArrowRight } from "lucide-react";
import { AnimatePresence } from "motion/react";
import SpringDialog from "./SpringDialog";
import { useState } from "react";
import { CalendarDays, SlidersHorizontal, X } from "lucide-react";
import { newCardLimits, goals, type DailyTask } from "@/types/learning";
import {
  stages,
  localDate,
  getCurrentDay,
  getDaysUntilStart,
  getProjectedLevel,
  getStageForDay,
  getTodayTasks,
  getStreak,
  finishedDates,
  getPaceStatus,
} from "@/lib/curriculum-plan";
import { useProgress } from "@/lib/use-progress";
import { activeMistakes, categories, countsFor } from "@/lib/mistakes";
import DailyChecklist from "@/components/DailyChecklist";
import CefrTimeline from "@/components/CefrTimeline";

export default function Today({ lessons }: { lessons: typeof course }) {
  const [restored, setRestored] = useState(false);
  const [settings, setSettings] = useState(false);
  const closeSettings = () => setSettings(false);
  const { state, update, unsaved } = useProgress();
  if (!state)
    return (
      <div role="status" className="text-secondary">
        Loading today’s study plan…
      </div>
    );
  const { today, progress } = state;
  const { startDate, dailyGoal, completed } = progress;
  const active = activeMistakes(progress.mistakes);
  const top = [...countsFor(active)].sort((a, b) => b[1] - a[1])[0]?.[0];
  const next = lessons.find((l) => !progress.completedLessonIds.includes(l.id));
  const resume = progress.completedLessonIds.length > 0 && progress.lastLessonId === next?.id;
  const ready = stages.filter(({ level }) => {
    const stage = lessons.filter((l) => l.level === level);
    return (
      stage.length > 0 &&
      stage.every((l) => progress.completedLessonIds.includes(l.id)) &&
      !examResults(progress.examAttempts, level).passed
    );
  });
  const day = getCurrentDay(startDate, today);
  const untilStart = getDaysUntilStart(startDate, today);
  const dates = finishedDates(progress, today);
  const checked = completed[today] ?? [];
  const tasks = getTodayTasks(dailyGoal);
  const minutes = tasks.reduce(
    (sum, t) => sum + (checked.includes(t.id) ? t.minutes : 0),
    0,
  );
  function toggle(id: DailyTask["id"]) {
    const date = localDate();
    const ids = completed[date] ?? [];
    update({
      ...progress,
      completed: {
        ...completed,
        [date]: ids.includes(id)
          ? ids.filter((item) => item !== id)
          : [...ids, id],
      },
    });
  }
  return (
    <>
      <header className="relative focus-strip">
        <div className="flex gap-2 items-center text-secondary text-sm font-medium font-mono tabular-nums">
          {restored ? (
            <>
              <span role="status">Backup restored.</span>
              <button
                className="text-accent underline -my-2.5 h-10"
                onClick={() => setRestored(false)}
              >
                Dismiss
              </button>
            </>
          ) : (
            <>
              <CalendarDays size={17} />
              {new Date(today + "T12:00:00").toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </>
          )}
        </div>
        <h1 className="mt-3">Today’s focus</h1>
        <TouchButton
          className="settings flex gap-2 items-center absolute right-0"
          aria-label="Study settings"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setRestored(false);
            setSettings(true);
          }}
        >
          <SlidersHorizontal size={17} />
        </TouchButton>
        <p className="focus-meta">
          {untilStart
            ? "Starts in " +
              untilStart +
              (untilStart === 1 ? " day" : " days") +
              " · " +
              startDate
            : getStageForDay(day).level + " · Day " + day + " of 300"}{" "}
          · {minutes} / {dailyGoal} min
          {!untilStart && " · " + getStreak(dates, today) + "d streak"}
        </p>
        {untilStart > 0 && (
          <p className="mb-4 text-sm text-secondary">
            Early practice is optional. Your streak and progress begin on the
            start date.
          </p>
        )}
      </header>
      {unsaved && (
        <p role="alert">
          Storage is unavailable. Changes will only last until you reload.
        </p>
      )}
      <SpotlightCard as="section" className="panel guided-session next-hero">
        <div className="next-step">
          <div>
            <small>{next ? "Up next" : "Course complete"}</small>
            <h2>
              {next
                ? next.level + "." + next.order + " · " + next.title
                : "All lessons completed"}
            </h2>
          </div>
          <Link className="save" href={next ? "/learn/" + next.id : "/learn"}>
            {!next ? "Review course" : resume ? "Resume" : "Start lesson"} <ArrowRight size={17} />
          </Link>
        </div>
        {(next || active.length > 0) && (
          <div className="next-links">
            {next && <StudyLinks compact id={next.id} level={next.level} />}
            {active.length > 0 && (
              <Link
                title={"Top: " + categories[top]}
                href="/review?tab=mistakes"
              >
                Weak spots ({active.length})
              </Link>
            )}
          </div>
        )}
        {ready.map(({ level }) => (
          <Link key={level} className="ready-exam" href={examLink(level)}>
            <span>Level ready · Take the {level} Mock Exam</span>
            <ArrowRight size={16} />
          </Link>
        ))}
      </SpotlightCard>
      <DailyChecklist
        reviewed={progress.dailyReviewCounts[today] ?? 0}
        practiced={progress.dailyOutputCounts[today] ?? 0}
        listened={progress.dailyListeningCounts[today] ?? 0}
        drilled={progress.dailyGrammarCounts[today] ?? 0}
        tasks={tasks}
        checked={checked}
        toggle={toggle}
      />
      <CefrTimeline
        day={day}
        finished={Math.min(300, dates.length)}
        projected={getProjectedLevel(dailyGoal)}
        pace={getPaceStatus(startDate, today, Math.min(300, dates.length))}
      />
      <AnimatePresence>
        {settings && (
          <SpringDialog close={closeSettings}>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const values = new FormData(event.currentTarget);
                const goal = goals.find(
                  (g) => g === Number(values.get("goal")),
                );
                const limit = newCardLimits.find(
                  (n) => n === Number(values.get("newCardsPerDay")),
                );
                if (goal && limit)
                  update({
                    ...progress,
                    startDate: String(values.get("start")),
                    dailyGoal: goal,
                    newCardsPerDay: limit,
                  });
                setSettings(false);
              }}
            >
              <div className="flex justify-between items-center">
                <h2 id="settings-title">Study settings</h2>
                <button
                  type="button"
                  onClick={closeSettings}
                  aria-label="Close"
                >
                  <X />
                </button>
              </div>
              <label>
                Start date
                <input
                  type="date"
                  name="start"
                  min="0001-01-01"
                  max="9999-12-31"
                  required
                  defaultValue={startDate}
                />
              </label>
              <label>
                Daily goal
                <select id="study-goal" name="goal" defaultValue={dailyGoal}>
                  {goals.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal} min · estimated {getProjectedLevel(goal)} by Day
                      300
                    </option>
                  ))}
                </select>
              </label>
              <label>
                New cards/day
                <select
                  id="new-cards-limit"
                  name="newCardsPerDay"
                  defaultValue={progress.newCardsPerDay}
                >
                  {newCardLimits.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <p className="mt-2 text-xs text-secondary">
                Shared across all levels. Scheduled reviews are always included.
              </p>
              <BackupControls
                progress={progress}
                restored={() => {
                  setSettings(false);
                  setRestored(true);
                }}
              />
              <div className="flex justify-end gap-5 mt-7">
                <button type="button" onClick={closeSettings}>Cancel</button>
                <TouchButton className="save">Save changes</TouchButton>
              </div>
            </form>
          </SpringDialog>
        )}
      </AnimatePresence>
    </>
  );
}
