import AnimatedNumber from "./AnimatedNumber";
import { clockLabel, timerAction, useDailyTimers } from "@/lib/daily-timers";
import {
  Play,
  Pause,
  RotateCcw,
  Layers,
  BookOpen,
  Headphones,
  PenLine,
  Check,
} from "lucide-react";
import type { DailyTask } from "@/types/learning";
const icons = {
  vocab: Layers,
  grammar: BookOpen,
  listening: Headphones,
  output: PenLine,
};
export default function DailyChecklist({
  tasks,
  reviewed,
  listened,
  drilled,
  practiced,
  checked,
  toggle,
}: {
  tasks: DailyTask[];
  reviewed: number;
  listened: number;
  drilled: number;
  practiced: number;
  checked: DailyTask["id"][];
  toggle: (id: DailyTask["id"]) => void;
}) {
  const timers = useDailyTimers();

  const activity: Record<DailyTask["id"], [number, string]> = {
    vocab: [reviewed, "reviewed"],
    grammar: [drilled, "drilled"],
    output: [practiced, "practiced"],
    listening: [listened, listened === 1 ? "session" : "sessions"],
  };
  const minutes = tasks.reduce(
    (sum, t) => sum + (checked.includes(t.id) ? t.minutes : 0),
    0,
  );
  const total = tasks.reduce((sum, t) => sum + t.minutes, 0);
  return (
    <section className="panel checklist">
      <div className="flex items-center justify-between">
        <h2>Daily checklist</h2>
        <div
          className="flex gap-2 items-center text-sm text-secondary"
          aria-live="polite"
        >
          <span>
            <b className="text-accent"><AnimatedNumber value={minutes} /></b> / {total} min
          </span>
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            strokeWidth="3.5"
            aria-hidden
          >
            <circle cx="14" cy="14" r="11" stroke="var(--bg-subtle)" />
            <circle
              cx="14"
              cy="14"
              r="11"
              stroke="var(--state-mastered)"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - (total > 0 ? (minutes / total) * 100 : 0)}
              transform="rotate(-90 14 14)"
            />
          </svg>
        </div>
      </div>
      {tasks.map(({ id, title, minutes }) => {
        const Icon = icons[id];
        const timer = timers[id];
        const running = timer?.deadline != null;
        const elapsed = timer && timer.remainingMs < minutes * 60000;
        const action = running
          ? "Pause"
          : timer?.remainingMs
            ? "Resume"
            : "Start";
        const checkboxId = "task-" + id;
        return (
          <div
            key={id}
            className="task flex items-center"
            data-running={running}
          >
            <label className="task-label" htmlFor={checkboxId}>
              <span className={"tile " + id}>
                <Icon size={21} />
              </span>
              <span className="task-title">
                <strong>{title}</strong>
                <small className="activity">
                  <span className="num">{activity[id][0]}</span>{" "}
                  {activity[id][1]} today
                </small>
              </span>
            </label>
            <div className="timer-controls">
              {elapsed && (
                <button
                  type="button"
                  aria-label={"Reset " + title + " timer"}
                  title="Reset"
                  onClick={() => timerAction(id, "reset")}
                >
                  <RotateCcw size={15} />
                </button>
              )}
              <span
                className="timer-value num"
                role="timer"
                aria-label={title + " time remaining"}
              >
                {timer ? clockLabel(timer.remainingMs) : minutes + " min"}
              </span>
              <button
                type="button"
                className="timer-toggle"
                aria-label={action + " " + title + " timer"}
                title={action}
                onClick={() => timerAction(id, "toggle")}
              >
                {running ? <Pause size={16} /> : <Play size={15} fill="currentColor" />}
                <span>{action}</span>
              </button>
            </div>
            <input
              id={checkboxId}
              className="sr-only"
              type="checkbox"
              checked={checked.includes(id)}
              onChange={() => toggle(id)}
            />
            <label htmlFor={checkboxId} className="box cursor-pointer">
              <Check size={16} strokeWidth={3} />
            </label>
          </div>
        );
      })}
    </section>
  );
}
