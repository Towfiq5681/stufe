"use client";
import MockExamRunner from "./MockExamRunner";
import { mocks } from "@/data/mock-exams";
import type { CEFRLevel } from "@/types/learning";
import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import {
  examModules,
  type ExamAttempt,
  type ExamModule,
} from "@/types/learning";

const specs = {
  Lesen: {
    english: "Reading",
    minutes: 65,
    task: "30 items · 18 correct to pass",
  },
  Hören: {
    english: "Listening",
    minutes: 40,
    task: "30 items · 18 correct to pass",
  },
  Schreiben: {
    english: "Writing",
    minutes: 75,
    task: "Forum post (~150 words) + formal message (~100 words)",
  },
  Sprechen: {
    english: "Speaking",
    minutes: 30,
    task: "15 min preparation + 15 min paired presentation and debate",
  },
};
type Clock = { remaining: number; deadline: number | null };
type Clocks = Partial<Record<ExamModule, Clock>>;
const timerKey = "stufe-b2.mock-clocks";
function restore(): Clocks {
  try {
    const data = JSON.parse(sessionStorage.getItem(timerKey) ?? "{}");
    const clocks: Clocks = {};
    for (const name of examModules) {
      const timer = data[name];
      if (
        timer &&
        Number.isFinite(timer.remaining) &&
        timer.remaining >= 0 &&
        timer.remaining <= specs[name].minutes * 60000 &&
        (timer.deadline === null || Number.isFinite(timer.deadline))
      )
        clocks[name] = timer;
    }
    return clocks;
  } catch {
    return {};
  }
}
function timeLabel(ms: number) {
  const seconds = Math.ceil(ms / 1000);
  return [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
function ModuleClock({ name }: { name: ExamModule }) {
  const [clocks, setClocks] = useState(restore);
  const [now, setNow] = useState(() => Date.now());
  const total = specs[name].minutes * 60000;
  const clock = clocks[name] ?? { remaining: total, deadline: null };
  const deadline = clock.deadline;
  const left =
    deadline === null ? clock.remaining : Math.max(0, deadline - now);
  const running = deadline !== null && left > 0;
  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    const timer = setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [running]);
  function change(reset: boolean) {
    const stamp = Date.now();
    const next = reset
      ? { remaining: total, deadline: null }
      : deadline === null
        ? { remaining: left, deadline: stamp + left }
        : { remaining: Math.max(0, deadline - stamp), deadline: null };
    const updated = { ...clocks, [name]: next };
    setClocks(updated);
    setNow(stamp);
    try {
      sessionStorage.setItem(timerKey, JSON.stringify(updated));
    } catch {
      /* In-memory timers still work when storage is disabled. */
    }
  }
  const prep = name === "Sprechen" && left > 900000;
  const phase = !left
    ? "Time’s up"
    : prep
      ? "Preparation"
      : name === "Sprechen"
        ? "Paired speaking"
        : "Time remaining";
  return (
    <div className="clock-block">
      <p className="text-sm text-secondary">{phase}</p>
      <div className="num countdown" role="timer">
        {timeLabel(prep ? left - 900000 : left)}
      </div>
      <div className="flex gap-3">
        <button className="save" disabled={!left} onClick={() => change(false)}>
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running ? "Pause" : left < total ? "Resume" : "Start"}
        </button>
        <button className="reset" onClick={() => change(true)}>
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
    </div>
  );
}
function LogForm({
  name,
  today,
  log,
}: {
  name: ExamModule;
  today: string;
  log: (attempt: ExamAttempt) => void;
}) {
  const [raw, setRaw] = useState(false);
  const [value, setValue] = useState("");
  const score = raw ? Math.round(Number(value) * 3.33) : Number(value);
  return (
    <form
      className="log-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!value || !Number.isInteger(score) || score < 0 || score > 100)
          return;
        log({
          id: crypto.randomUUID(),
          module: name,
          level: "B2",
          source: "manual",
          passed: score >= 60,
          date: String(new FormData(e.currentTarget).get("date")),
          score,
        });
        setValue("");
      }}
    >
      <h3>Log mock attempt</h3>
      <label>
        Attempt date
        <input
          name="date"
          className="num"
          type="date"
          min="0001-01-01"
          max="9999-12-31"
          defaultValue={today}
          required
        />
      </label>
      <label>
        {raw ? "Correct answers" : "Score"}{" "}
        <span className="num">/ {raw ? 30 : 100}</span>
        <input
          type="number"
          className="num"
          name="score"
          inputMode="numeric"
          min={0}
          max={raw ? 30 : 100}
          step={1}
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      {(name === "Lesen" || name === "Hören") && (
        <label className="raw">
          <input
            type="checkbox"
            checked={raw}
            onChange={(e) => {
              setRaw(e.target.checked);
              setValue("");
            }}
          />
          Use raw score{" "}
          {raw && value && score <= 100 && score >= 0 && (
            <span className="num">→ {score}/100</span>
          )}
        </label>
      )}
      <button className="save">Log attempt</button>
    </form>
  );
}
export default function ExamSimulator({
  active,
  initialModule = "Lesen",
  today,
  attempts,
  remove,
  log,
}: {
  active: boolean;
  initialModule?: ExamModule;
  today: string;
  attempts: ExamAttempt[];
  remove: (id: string) => void;
  log: (attempt: ExamAttempt) => void;
}) {
  const [name, setName] = useState<ExamModule>(initialModule);
  const [level, setLevel] = useState<CEFRLevel>("B2");
  const [manual, setManual] = useState(false);
  const [running, setRunning] = useState(false);
  const mock = mocks[level];
  // Stable sorting preserves the most recent entry first for ties.
  const history = attempts
    .filter((a) => a.level === level)
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date));
  const results = examModules.map((module) => ({
    module,
    score: history.find((a) => a.module === module)?.score,
  }));
  const passed = results.every((r) => r.score !== undefined && r.score >= 60);
  const spec = specs[name];
  return (
    <section className="exam">
      <div className="exam-tools">
        <div role="group" className="gym-switch" aria-label="Exam format">
          <button
            disabled={running}
            aria-pressed={!manual}
            onClick={() => setManual(false)}
          >
            Interactive mock
          </button>
          <button
            disabled={running}
            aria-pressed={manual}
            onClick={() => {
              setLevel("B2");
              setManual(true);
            }}
          >
            Official PDF timer &amp; logger
          </button>
        </div>
        {!manual && (
          <div className="gym-switch" role="group" aria-label="Exam level">
            {(["A1", "A2", "B1", "B2"] as const).map((l, i) => (
              <button
                key={l}
                aria-pressed={level === l}
                disabled={running}
                onClick={() => setLevel(l)}
              >
                {[l, l, "B1 Gate", "B2 Exam"][i]}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="mock-header">
        <div>
          <h2>
            {mock.title} · {manual ? "PDF practice" : "Practice mock"}
          </h2>
          <p>
            Each module needs <span className="num">60/100</span>. The latest
            dated score counts.
          </p>
        </div>
        <div role="status">
          Overall mock status{" "}
          <strong>{passed ? "Passed" : "Incomplete"}</strong>
        </div>
      </div>
      <div className="modules" role="group" aria-label="Exam module">
        {results.map(({ module, score }) => (
          <button
            key={module}
            aria-pressed={name === module}
            disabled={running}
            onClick={() => setName(module)}
          >
            <strong>{module}</strong>
            <span className="num">
              {module === "Sprechen" && level === "B2"
                ? "15 + 15"
                : manual
                  ? specs[module].minutes
                  : mock.minutes[module]}{" "}
              min
            </span>
            <span
              className="module-score"
              data-status={
                score === undefined ? "empty" : score >= 60 ? "pass" : "fail"
              }
            >
              {score !== undefined && <b className="num">{score} </b>}
              {score === undefined
                ? "No score"
                : score >= 60
                  ? "Pass"
                  : "Retake needed"}
            </span>
          </button>
        ))}
      </div>
      {!manual ? (
        <MockExamRunner
          key={level + name}
          level={level}
          name={name}
          active={active}
          onRunning={setRunning}
          log={log}
        />
      ) : (
        <section className="panel module-work">
          <div>
            <h2>
              {name}{" "}
              <span className="text-secondary font-medium">
                · {spec.english}
              </span>
            </h2>
            <p className="num text-sm text-secondary mt-2">{spec.task}</p>
            <ModuleClock key={name} name={name} />
            <a
              className="inline-flex gap-1 items-center text-accent font-semibold text-sm"
              href="https://www.goethe.de/de/spr/prf/ueb/pb2.html"
              target="_blank"
              rel="noreferrer"
            >
              Official practice materials <ArrowUpRight size={16} />
            </a>
          </div>
          <LogForm key={name} name={name} today={today} log={log} />
        </section>
      )}
      {history.length > 0 && (
        <section className="panel attempts">
          <h2>Attempt history</h2>
          {history.map(({ id, date, module, score, source }) => (
            <div key={id}>
              <time className="num">{date}</time>
              <b>
                {module}
                <small className="block text-secondary">
                  {level} · {source}
                </small>
              </b>
              <span className="num">{score}/100</span>
              <span>{score >= 60 ? "Pass" : "Retake needed"}</span>
              <button
                type="button"
                aria-label={["Remove", module, "score", score, "on", date].join(
                  " ",
                )}
                onClick={() => remove(id)}
              >
                Remove
              </button>
            </div>
          ))}
        </section>
      )}
    </section>
  );
}
