"use client";
import TouchButton from "@/components/TouchButton";
import SpotlightCard from "./SpotlightCard";
import BackupControls from "./BackupControls";
import StudyLinks from "./StudyLinks";
import { examLink } from "@/data/lessons/pipeline";
import { examResults } from "@/lib/exam-results";
import { StudyLink as Link } from "./OfflineSupport";
import type { course } from "@/data/lessons";
import { ArrowRight, BookOpen } from "lucide-react";
import { AnimatePresence } from "motion/react";
import SpringDialog from "./SpringDialog";
import { useState } from "react";
import {
  CalendarDays,
  SlidersHorizontal,
  Flame,
  Target,
  X,
} from "lucide-react";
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
  const [restored,setRestored] = useState(false);
  const [settings, setSettings] = useState(false);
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
      <header className="relative">
        <div className="flex gap-2 items-center text-secondary text-sm font-medium font-mono tabular-nums">
          <CalendarDays size={17} />
          {new Date(today + "T12:00:00").toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </div>
        <h1 className="mt-3">Today’s focus</h1>
        <TouchButton
          className="settings flex gap-2 items-center absolute right-0"
          aria-label="Study settings"
          onClick={() => { setRestored(false); setSettings(true); }}
        >
          <SlidersHorizontal size={17} />
          <span>Study settings</span>
        </TouchButton>
        <div className="metrics flex items-center">
          {untilStart > 0 ? (
            <span>
              Starts in {untilStart} {untilStart === 1 ? "day" : "days"} ·{" "}
              {startDate}
            </span>
          ) : (
            <>
              <strong>{getStageForDay(day).level}</strong>
              <span>Day {day} of 300</span>
            </>
          )}
          <div>
            <Target size={18} />
            <span>{dailyGoal} min</span> goal
          </div>
          {!untilStart && (
            <div>
              <Flame size={18} color="var(--state-alert)" />
              <span>{getStreak(dates, today)} day</span> streak
            </div>
          )}
        </div>
        {untilStart > 0 && (
          <p className="mb-4 text-sm text-secondary">
            Early practice is optional. Your streak and progress begin on the
            start date.
          </p>
        )}
      </header>
      {restored && <p className="sync-notice" role="status">Backup restored.<button onClick={()=>setRestored(false)}>Dismiss</button></p>}
      {unsaved && (
        <p role="alert">
          Storage is unavailable. Changes will only last until you reload.
        </p>
      )}
      <CefrTimeline
        day={day}
        finished={Math.min(300, dates.length)}
        projected={getProjectedLevel(dailyGoal)}
        pace={getPaceStatus(startDate, today, Math.min(300, dates.length))}
      />
      <SpotlightCard as="section" className="panel guided-session">
        <Link
          className="resume-course"
          href={next ? "/learn/" + next.id : "/learn"}
        >
          <BookOpen size={22} />
          <div>
            <strong>{next ? "Continue learning" : "Review course"}</strong>
            <p>
              {next ? (
                <>
                  Next lesson:{" "}
                  <span className="num">
                    {next.level}.{next.order}
                  </span>{" "}
                  · {next.title}
                </>
              ) : (
                "All available lessons completed"
              )}
            </p>
          </div>
          {!next && <ArrowRight size={19} />}
        </Link>
        {next && <StudyLinks compact id={next.id} level={next.level} />}
        {ready.map(({ level }) => (
          <Link key={level} className="ready-exam" href={examLink(level)}>
            <span>Level ready · Take the {level} Mock Exam</span>
            <ArrowRight size={16} />
          </Link>
        ))}
        <Link className="weak-link" href="/review?tab=mistakes">
          <span>
            <strong>Weak spots</strong>
            <small>
              {active.length
                ? active.length +
                  " active mistake" +
                  (active.length === 1 ? "" : "s") +
                  " · Top: " +
                  categories[top]
                : "No active mistakes"}
            </small>
          </span>
          <span>
            {active.length ? "Drill mistakes" : "Fehlerbuch"}{" "}
            <ArrowRight size={16} />
          </span>
        </Link>
      </SpotlightCard>
      <DailyChecklist
        reviewed={progress.dailyReviewCounts[today] ?? 0}
        practiced={progress.dailyOutputCounts[today] ?? 0}
        listened={progress.dailyListeningCounts[today] ?? 0}
        drilled={progress.dailyGrammarCounts[today] ?? 0}
        tasks={getTodayTasks(dailyGoal)}
        checked={checked}
        toggle={toggle}
      />
      <AnimatePresence>
        {settings && (
          <SpringDialog close={() => setSettings(false)}>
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
                  onClick={() => setSettings(false)}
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
              <BackupControls progress={progress} restored={()=>{
                setSettings(false);
                setRestored(true);
              }} />
              <div className="flex justify-end gap-5 mt-7">
                <button type="reset">Cancel</button>
                <TouchButton className="save">Save changes</TouchButton>
              </div>
            </form>
          </SpringDialog>
        )}
      </AnimatePresence>
    </>
  );
}
