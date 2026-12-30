"use client";
import {celebrate} from "@/lib/owl-events";
import TouchButton from "@/components/TouchButton";
import AnimatedNumber from "./AnimatedNumber";
import { Switch } from "./SegmentedControl";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Headphones, Play } from "lucide-react";
import type { CEFRLevel, ExamAttempt, ExamModule } from "@/types/learning";
import { mocks, type ExamPart, type ExamTask } from "@/data/mock-exams";
import { localDate } from "@/lib/curriculum-plan";
import { clockLabel } from "@/lib/daily-timers";
import { speakReply } from "@/lib/speech";
import { useProgress } from "@/lib/use-progress";
import { useAudioRecorder } from "@/lib/use-audio-recorder";
import RecorderControls from "./RecorderControls";
import { requestAi } from "./AiFeedback";
import { useSpeechSupported } from "./Speaker";

function useTracks({ parts, active }: { parts: ExamPart[]; active: boolean }) {
  const supported = useSpeechSupported();
  const [counts, setCounts] = useState<number[]>(parts.map(() => 0));
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState<number | null>(null);
  const [error, setError] = useState("");
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => {
    if (!active) return;
    return () => {
      if (current.current) {
        current.current = null;
        window.speechSynthesis.cancel();
        setPlaying(null);
      }
    };
  }, [active]);
  function play(i: number) {
    const track = parts[i];
    if (!active || playing !== null || counts[i] >= track.plays) return;
    setError("");
    setPlaying(i);
    setCounts((c) => c.map((v, n) => (n === i ? v + 1 : v)));
    function line(j: number) {
      const speech = speakReply(track.lines[j], "de", speed);
      const fail = () => {
        if (speech && current.current !== speech) return;
        current.current = null;
        setError(
          "Playback failed. Check your German speech voice and try again.",
        );
        setPlaying(null);
        setCounts((c) => c.map((v, n) => (n === i ? v - 1 : v)));
      };
      if (!speech) {
        fail();
        return;
      }
      current.current = speech;
      speech.onerror = fail;
      speech.onend = () => {
        if (current.current !== speech) return;
        if (j + 1 < track.lines.length) line(j + 1);
        else {
          current.current = null;
          setPlaying(null);
        }
      };
    }
    line(0);
  }
  const settings = (
    <div className="exam-player">
      <div className="exam-line">
        <b>Listening speed</b>
        <Switch
          label="Listening speed"
          items={[0.8, 1]}
          value={speed}
          change={setSpeed}
          disabled={playing !== null}
          caption={(s) => s.toFixed(1) + "x"}
        />
      </div>
      {!supported && (
        <p>Use a browser with German speech synthesis to play these tracks.</p>
      )}

      {error && <p role="alert">{error}</p>}
    </div>
  );
  function control(i: number) {
    const t = parts[i];
    return (
      <div className="exam-line" key={t.title}>
        <span>
          Track {i + 1} · {t.plays === 1 ? "Single play" : "Double play"} ·{" "}
          <span className="num">
            {counts[i]}/{t.plays}
          </span>
        </span>
        <TouchButton
          className="reset"
          disabled={!supported || playing !== null || counts[i] >= t.plays}
          onClick={() => play(i)}
        >
          <Headphones size={16} />
          {playing === i ? "Playing…" : "Play track " + (i + 1)}
        </TouchButton>
      </div>
    );
  }
  return { settings, control };
}

type ExerciseProps = {
  active: boolean;
  expired: boolean;
  finish: (score: number) => void;
  submitted: boolean;
};
function Receptive({
  parts,
  listening,
  active,
  expired,
  finish,
  submitted,
}: ExerciseProps & { parts: ExamPart[]; listening: boolean }) {
  const tracks = useTracks({
    parts,
    active: active && listening && !expired && !submitted,
  });
  const questions = parts.flatMap((p) => p.questions);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const correct = questions.filter(
    (q, i) => answers[i] === q.correctIndex,
  ).length;
  function submit() {
    finish(Math.round((correct * 100) / questions.length));
  }
  const timeout = useEffectEvent(submit);
  useEffect(() => {
    if (expired && !submitted) timeout();
  }, [expired, submitted]);
  return (
    <>
      {listening && !submitted && !expired && tracks.settings}
      <p className="exam-hint num">
        {submitted
          ? correct + " / " + questions.length + " correct"
          : Object.keys(answers).length +
            " / " +
            questions.length +
            " answered"}
      </p>
      {parts.map((part, n) => (
        <section
          className={"exam-part " + (listening && !submitted ? "blind" : "")}
          key={part.title}
        >
          <article lang="de">
            {listening && !submitted ? (
              <div lang="en">{tracks.control(n)}</div>
            ) : (
              <h3>{part.title}</h3>
            )}
            {(!listening || submitted) && (
              <div className="exam-text">
                {part.lines.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            )}
          </article>
          <div>
            {part.questions.map((q) => {
              const i = questions.indexOf(q);
              return (
                <fieldset key={i} disabled={submitted || expired}>
                  <legend lang="de">
                    {i + 1}. {q.prompt}
                  </legend>
                  {q.options.map((option, k) => (
                    <label lang="de" key={k}>
                      <input
                        type="radio"
                        name={"item-" + i}
                        checked={answers[i] === k}
                        onChange={() => setAnswers((a) => ({ ...a, [i]: k }))}
                      />
                      {option}
                    </label>
                  ))}
                  {submitted && (
                    <div className="exam-proof">
                      <strong data-right={answers[i] === q.correctIndex}>
                        {answers[i] === q.correctIndex
                          ? "Correct"
                          : answers[i] === undefined
                            ? "Unanswered"
                            : "Incorrect"}{" "}
                        · {q.options[q.correctIndex]}
                      </strong>
                      <p>{q.explanation}</p>
                      <mark lang="de">{q.proofQuoteDe}</mark>
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>
        </section>
      ))}
      {!submitted && (
        <div className="exam-line">
          <small>Unanswered items count as incorrect.</small>
          <TouchButton className="save" onClick={submit}>
            Submit answers
          </TouchButton>
        </div>
      )}
    </>
  );
}

function ProductionTask({
  task,
  level,
  active,
  expired,
  submitted,
  selected,
  select,
  report,
}: {
  task: ExamTask;
  level: CEFRLevel;
  active: boolean;
  expired: boolean;
  submitted: boolean;
  selected: boolean;
  select: () => void;
  report: (score?: number) => void;
}) {
  const { userEmail } = useProgress();
  const writing = task.targetWords > 0;
  const rec = useAudioRecorder(
    !writing && selected && active && !expired && !submitted,
  );
  const [draft, setDraft] = useState("");
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState("");
  const previous = useRef(rec.clip);
  function clear() {
    setFeedback("");
    setError("");
    setScore("");
    report();
  }
  const invalidate = useEffectEvent(clear);
  useEffect(() => {
    if (previous.current !== rec.clip) {
      previous.current = rec.clip;
      invalidate();
    }
  }, [rec.clip]);
  async function grade() {
    if (pending || (!writing && !rec.clip)) return;
    clear();
    setPending(true);
    setError("");
    try {
      const result = writing
        ? await requestAi({ mode: "grade_writing", promptId: task.id, draft })
        : await requestAi({
            mode: "grade_speaking",
            level,
            promptTitle: task.title,
            promptText: task.promptDe,
            contentPoints: task.bullets,
            audioBase64: rec.clip!.audioBase64,
            mimeType: rec.clip!.mimeType,
          });
      const value = Math.round(result.estimatedScore);
      setScore(String(value));
      report(value);
      setFeedback(
        "summary" in result
          ? result.summary
          : result.pronunciationTips.join(" "),
      );
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not grade this response.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="exam-output">
      <div lang="de">
        <h3>{task.title}</h3>
        <p>{task.promptDe}</p>
        <ul>
          {task.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
      {writing ? (
        <label>
          Your draft ·{" "}
          <span className="num">
            {words} / {task.targetWords} words
          </span>
          <textarea
            rows={7}
            lang="de"
            value={draft}
            readOnly={expired || pending || submitted}
            onChange={(e) => {
              setDraft(e.target.value);
              clear();
            }}
          />
        </label>
      ) : selected ? (
        <>
          <p>Record up to 3 minutes of this part for feedback.</p>
          <RecorderControls rec={rec} busy={pending || expired || submitted} />
        </>
      ) : !submitted && !expired ? (
        <TouchButton className="reset" onClick={select}>
          Select for recording
        </TouchButton>
      ) : null}
      {!submitted && (
        <div className="exam-line">
          <label>
            Self-score / 100
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={score}
              disabled={pending}
              onChange={(e) => {
                const s = e.target.value;
                setScore(s);
                setFeedback("");
                report(s && e.target.validity.valid ? Number(s) : undefined);
              }}
            />
          </label>
          {userEmail && (
            <TouchButton
              className="reset"
              disabled={pending || (writing ? words < 15 : !rec.clip)}
              onClick={grade}
            >
              {pending ? "Grading…" : "Grade with AI"}
            </TouchButton>
          )}
        </div>
      )}
      {!submitted && (
        <small>
          {userEmail
            ? writing
              ? "AI grading sends your draft to Gemini (minimum 15 words)."
              : "AI grading sends your clip to Gemini."
            : "Enter a practice score, or sign in before starting for AI grading."}
        </small>
      )}
      {feedback && (
        <p role="status">
          AI estimate · {score}/100 · {feedback}
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

function Productive({
  tasks,
  level,
  finish,
  ...props
}: ExerciseProps & { tasks: ExamTask[]; level: CEFRLevel }) {
  const [selected, setSelected] = useState(0);
  const [scores, setScores] = useState<(number | undefined)[]>(
    tasks.map(() => undefined),
  );
  const ready = scores.every((s) => s !== undefined);
  const total = Math.round(
    scores.reduce<number>((sum, s) => sum + (s ?? 0), 0) / tasks.length,
  );
  return (
    <>
      {tasks.map((task, i) => (
        <ProductionTask
          key={task.id}
          task={task}
          level={level}
          {...props}
          selected={i === selected}
          select={() => setSelected(i)}
          report={(value) =>
            setScores((old) => old.map((s, j) => (i === j ? value : s)))
          }
        />
      ))}
      {!props.submitted && (
        <div className="exam-line">
          <p>
            {tasks.length > 1
              ? "Score both parts. Each counts equally."
              : "Score your response."}{" "}
            {ready && total + "/100"}
          </p>
          <TouchButton
            className="save"
            disabled={!ready}
            onClick={() => finish(total)}
          >
            Save module
          </TouchButton>
        </div>
      )}
    </>
  );
}

export default function MockExamRunner({
  level,
  name,
  active,
  onRunning,
  log,
}: {
  level: CEFRLevel;
  name: ExamModule;
  active: boolean;
  onRunning: (value: boolean) => void;
  log: (a: ExamAttempt) => void;
}) {
  const mock = mocks[level];
  const [deadline, setDeadline] = useState(0);
  const [left, setLeft] = useState(0);
  const [result, setResult] = useState<number>();
  const [confirm, setConfirm] = useState(false);
  const saved = useRef(false);
  const top = useRef<HTMLElement>(null);
  const submitted = result !== undefined;
  const prep = level === "B2" && name === "Sprechen" && left > 900000;
  const receptive = name === "Lesen" || name === "Hören";
  const ticking = deadline > 0 && !submitted && left > 0;
  useEffect(() => {
    if (!ticking) return;
    const tick = () => setLeft(Math.max(0, deadline - Date.now()));
    const interval = setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [deadline, ticking]);
  function finish(score: number) {
    if (saved.current) return;
    saved.current = true;
    log({
      id: crypto.randomUUID(),
      date: localDate(),
      module: name,
      level,
      score,
      passed: score >= 60,
      source: "mock",
    });
    if(score>=60)celebrate();
    setResult(score);
    onRunning(false);
    if (active) top.current?.scrollIntoView({ block: "start" });
  }
  function reset() {
    setDeadline(0);
    setConfirm(false);
    setResult(undefined);
    onRunning(false);
    saved.current = false;
  }
  const props = { active, expired: !left, submitted, finish };
  return (
    <section className="panel exam-run" ref={top}>
      <div className="exam-line">
        <h2>
          {level} · {name}
        </h2>
        {!deadline ? (
          <TouchButton
            className="save"
            onClick={() => {
              const duration = mock.minutes[name] * 60000;
              setLeft(duration);
              setDeadline(Date.now() + duration);
              onRunning(true);
            }}
          >
            <Play size={16} /> Start {name}
          </TouchButton>
        ) : submitted ? (
          <TouchButton className="reset" onClick={reset}>
            Try again
          </TouchButton>
        ) : (
          <TouchButton className="reset" onClick={() => setConfirm(!confirm)}>
            End early
          </TouchButton>
        )}
      </div>
      {!deadline ? (
        <p>
          {receptive
            ? mock[name].length +
              (name === "Lesen" ? " texts" : " tracks") +
              " · " +
              mock[name].flatMap((p) => p.questions).length +
              " questions · Automatic submission at time limit."
            : mock[name].map((t) => t.title).join(" · ") +
              " · Self-score or use an AI estimate."}
        </p>
      ) : (
        <>
          {submitted ? (
            <h3 role="status" data-right={result >= 60}>
              <AnimatedNumber value={result} />/100 · {result >= 60 ? "Pass" : "Retake needed"} · Saved
            </h3>
          ) : (
            <>
              {confirm && (
                <div className="exam-line">
                  Discard this attempt?
                  <TouchButton className="reset" onClick={reset}>
                    Discard
                  </TouchButton>
                  <TouchButton className="save" onClick={() => setConfirm(false)}>
                    Continue
                  </TouchButton>
                </div>
              )}
              <div className="exam-time" role="timer">
                {!left
                  ? "Time’s up · score your response"
                  : prep
                    ? "Preparation"
                    : level === "B2" && name === "Sprechen"
                      ? "Speaking"
                      : "Time left"}{" "}
                <b className="num">{clockLabel(prep ? left - 900000 : left)}</b>
              </div>
            </>
          )}
          {receptive ? (
            <Receptive
              parts={mock[name]}
              listening={name === "Hören"}
              {...props}
            />
          ) : (
            <Productive tasks={mock[name]} level={level} {...props} />
          )}
        </>
      )}
    </section>
  );
}
