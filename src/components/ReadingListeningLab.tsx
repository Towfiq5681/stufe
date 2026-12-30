"use client";

import ToolPanel from "./ToolPanel";
import TouchButton from "@/components/TouchButton";
import DictationLab from "./DictationLab";
import ShadowingLab from "./ShadowingLab";
import Reveal from "./Reveal";
import Disclosure from "./Disclosure";
import { LevelSelect, Switch } from "./SegmentedControl";
import { useEffect, useRef, useState } from "react";
import { StudyLink as Link } from "./OfflineSupport";
import {
  Check,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Plus,
  BookOpen,
} from "lucide-react";
import { passages } from "@/data/reading-listening";
import { vocabSeed } from "@/data/vocab-seed";
import { spokenLine, type Passage } from "@/lib/passage";
import { useProgress } from "@/lib/use-progress";
import { localDate } from "@/lib/curriculum-plan";
import { cardKey, customCard } from "@/lib/csv-import";
import { speakReply } from "@/lib/speech";
import { requestAi } from "./AiFeedback";
import Speaker from "./Speaker";

const levels = ["A1", "A2", "B1", "B2"] as const;
type Level = (typeof levels)[number];

const modes = {
  passages: "Passages",
  dictation: "Dictation",
  shadowing: "Shadowing",
} as const;
type Props = {
  active: boolean;
  initialLevel?: Level;
  passageId: string | null;
};
export default function ReadingListeningLab({
  initialMode,
  ...props
}: Props & { initialMode: keyof typeof modes }) {
  const [mode, setMode] = useState(initialMode);
  return (
    <div className="tool-layout">
      <div className="listen-modes">
        <Switch
          label="Listening mode"
          items={["passages", "dictation", "shadowing"] as const}
          caption={(m) => modes[m]}
          value={mode}
          change={setMode}
        />
      </div>
      <div hidden={mode !== "passages"}>
        <PassageLab {...props} active={props.active && mode === "passages"} />
      </div>
      {mode === "dictation" && (
        <DictationLab active={props.active} initialLevel={props.initialLevel} />
      )}
      {mode === "shadowing" && (
        <ShadowingLab active={props.active} initialLevel={props.initialLevel} />
      )}
    </div>
  );
}
function PassageLab({ active, initialLevel, passageId }: Props) {
  const { state, userEmail } = useProgress();
  const generator = useRef<HTMLDialogElement>(null);
  const [extra, setExtra] = useState<Passage[]>([]);
  const [current, select] = useState(
    () =>
      passages.find(
        (p) =>
          p.id === passageId && (!initialLevel || p.level === initialLevel),
      ) ??
      passages.find((p) => p.level === initialLevel) ??
      passages[0],
  );
  const [level, setLevel] = useState<Level>(current.level);
  const [topic, setTopic] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const all = [...extra, ...passages];
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? all : all.filter((p) => p.level === current.level);
  const done = state?.progress.completedPassageIds ?? [];
  async function generate() {
    setBusy(true);
    setError("");
    try {
      const p = await requestAi({
        mode: "generate_passage",
        topic: topic.trim(),
        level,
      });
      setExtra((prev) => [p, ...prev]);
      select(p);
      generator.current?.close();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="studio">
      <div className="studio-row">
        <span className="num">
          {passages.filter((p) => done.includes(p.id)).length} /{" "}
          {passages.length} complete
        </span>
      </div>
      <div className="studio-picker">
        <LevelSelect
          label="Passage level"
          value={showAll ? "All" : current.level}
          change={(l) => {
            setShowAll(l === "All");
            if (l === "All") return;
            if (l !== current.level) select(all.find((p) => p.level === l)!);
            setLevel(l);
          }}
        />
      </div>
      <ToolPanel title="Generate a passage" dialog={generator}>
        {userEmail ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void generate();
            }}
          >
            <select
              aria-label="Generation level"
              value={level}
              disabled={busy}
              onChange={(e) => setLevel(e.target.value as Level)}
            >
              {levels.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
            <input
              aria-label="Topic"
              placeholder="Topic, e.g. a night train"
              value={topic}
              minLength={2}
              maxLength={80}
              required
              disabled={busy}
              onChange={(e) => setTopic(e.target.value)}
            />
            <TouchButton
              className="save"
              disabled={busy || topic.trim().length < 2}
            >
              {busy ? "Generating…" : "Generate"}
            </TouchButton>
          </form>
        ) : (
          <Link href="/login">Sign in to generate passages</Link>
        )}
        {error && <p role="alert">{error}</p>}
        {userEmail && (
          <small>
            Generated passages stay in this session. Added cards and completions
            are saved.
          </small>
        )}
      </ToolPanel>
      <Study
        key={current.id}
        picker={
          <select
            aria-label="Passage"
            value={current.id}
            onChange={(e) => select(list.find((p) => p.id === e.target.value)!)}
          >
            {list.map((p, i) => (
              <option key={p.id} value={p.id}>
                {done.includes(p.id) ? "✓ " : ""}
                {i + 1}. {showAll && p.level + " · "}
                {p.title}
              </option>
            ))}
          </select>
        }
        passage={current}
        active={active}
        next={() => select(all[(all.indexOf(current) + 1) % all.length])}
      />
    </div>
  );
}

function Player({ passage, active }: { passage: Passage; active: boolean }) {
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [position, setPosition] = useState(0);
  const [error, setError] = useState(false);
  const voice = useRef<SpeechSynthesisUtterance | null>(null);
  const cursor = useRef(0);
  // Short utterances avoid engine timeouts on long paragraphs. Resume at the current sentence.
  const segments = passage.paragraphs.flatMap((p, index) =>
    spokenLine(p)
      .split(/(?<=[.!?])\s+/)
      .map((text) => ({ text, index })),
  );

  function stop() {
    if (voice.current) {
      voice.current = null;
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setPlaying(false);
  }
  useEffect(() => {
    if (!active) return;
    const visibility = () => setHidden(document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      stop();
    };
  }, [active]);

  function play(i: number, rate = speed) {
    voice.current = null;
    if (i === 0) setProgress(0);
    const u = speakReply(segments[i].text, "de", rate);
    setError(!u);
    if (!u) {
      setSpeaking(false);
      setPlaying(false);
      return;
    }
    cursor.current = i;
    voice.current = u;
    setPosition(segments[i].index);
    setPlaying(true);
    u.onstart = u.onresume = () => {
      if (voice.current !== u) return;
      setSpeaking(true);
      setProgress((segments[i].index + 1) / passage.paragraphs.length);
    };
    u.onpause = () => {
      if (voice.current === u) setSpeaking(false);
    };
    u.onerror = (e) => {
      if (voice.current !== u) return;
      voice.current = null;
      setPlaying(false);
      setSpeaking(false);
      setError(!["interrupted", "canceled"].includes(e.error));
    };
    u.onend = () => {
      if (voice.current !== u) return;
      setSpeaking(false);
      if (i + 1 < segments.length) play(i + 1, rate);
      else {
        cursor.current = 0;
        voice.current = null;
        setPlaying(false);
        setProgress(1);
      }
    };
  }
  return (
    <>
      <div className="studio-player" role="group" aria-label="German audio">
        <TouchButton
          className="save"
          onClick={() => (playing ? stop() : play(cursor.current))}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Pause" : "Play"}
        </TouchButton>
        <button onClick={() => play(0)}>
          <RotateCcw size={15} />
          Replay
        </button>
        <div className="listening-meter">
          <span
            aria-hidden
            className="equalizer"
            data-speaking={speaking}
            data-hidden={hidden}
          >
            <i />
            <i />
            <i />
            <i />
          </span>
          <span
            className="segment-track"
            role="progressbar"
            aria-label="Passage segments"
            aria-valuenow={Math.round(progress * passage.paragraphs.length)}
            aria-valuemin={0}
            aria-valuemax={passage.paragraphs.length}
          >
            <span style={{ transform: "scaleX(" + progress + ")" }} />
          </span>
          <span className="num">
            {position + 1} / {passage.paragraphs.length}
          </span>
        </div>
        <Switch
          label="Playback speed"
          value={speed}
          items={[0.8, 1]}
          caption={(r) => (r === 1 ? "1.0x Normal" : "0.8x Slow")}
          change={(rate) => {
            setSpeed(rate);
            if (playing && rate !== speed) play(cursor.current, rate);
          }}
        />
      </div>
      {error && (
        <p role="alert">
          Audio unavailable. Check your German speech voice or reveal the text
          below.
        </p>
      )}
    </>
  );
}

function Study({
  picker,
  passage: p,
  active,
  next,
}: {
  picker: React.ReactNode;
  passage: Passage;
  active: boolean;
  next: () => void;
}) {
  const { state, update } = useProgress();
  const [hidden, hide] = useState(p.recommendedMode === "Hören");
  const [english, translate] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, go] = useState(0);
  const q = p.questions[index];
  const answered = answers[index] !== undefined;
  const score = answers.filter(
    (a, i) => p.questions[i].correctIndex === a,
  ).length;
  const saved = new Set(
    [...vocabSeed, ...(state?.progress.customCards ?? [])].map(cardKey),
  );
  const title = useRef<HTMLHeadingElement>(null);
  function answer(option: number) {
    if (answered) return;
    setAnswers([...answers, option]);
    if (index === p.questions.length - 1) {
      const today = localDate();
      update((prev) => ({
        ...prev,
        completedPassageIds: prev.completedPassageIds.includes(p.id)
          ? prev.completedPassageIds
          : [...prev.completedPassageIds, p.id],
        dailyListeningCounts: {
          ...prev.dailyListeningCounts,
          [today]: (prev.dailyListeningCounts[today] ?? 0) + 1,
        },
      }));
    }
  }
  return (
    <>
      <article className="panel studio-reader">
        <div className="studio-row">
          <span>
            {p.recommendedMode === "Hören" ? (
              <Headphones size={16} />
            ) : (
              <BookOpen size={16} />
            )}
            {p.level} · {p.recommendedMode} · {p.format}
          </span>
          <span className="num">{p.estimatedMinutes} min</span>
        </div>
        <h2 lang="de" className="passage-title" ref={title}>
          <span>{p.title} ▾</span>
          {picker}
        </h2>
        <Player passage={p} active={active} />
        <div className="studio-row studio-tools">
          <label>
            <input
              type="checkbox"
              checked={hidden}
              onChange={(e) => {
                hide(e.target.checked);
                translate(false);
              }}
            />{" "}
            Hide text (Listening mode)
          </label>
          {!hidden && (
            <button aria-expanded={english} onClick={() => translate(!english)}>
              {english ? "Hide English" : "Show English"}
            </button>
          )}
        </div>
        {hidden ? (
          <TouchButton className="studio-reveal" onClick={() => hide(false)}>
            Reveal German text
          </TouchButton>
        ) : (
          <div className="studio-copy" lang="de">
            {p.paragraphs.map((line, i) => (
              <p key={i}>
                {typeof line !== "string" && <strong>{line.speaker}: </strong>}
                {spokenLine(line)}
              </p>
            ))}
          </div>
        )}
        <Reveal open={!hidden && english}>
          <div className="studio-copy translation">{p.englishSummary}</div>
        </Reveal>
      </article>
      <section className="panel studio-check">
        <div className="studio-row">
          <h2>Comprehension</h2>
          <span className="num" aria-live="polite">
            Score {score} / 4
          </span>
        </div>
        <fieldset key={index} lang="de">
          <legend>
            <span className="num">{index + 1}.</span> {q.prompt}
          </legend>
          <div className="options">
            {q.options.map((o, i) => (
              <button
                key={o}
                disabled={answered}
                onClick={() => answer(i)}
                data-result={
                  answered && i === q.correctIndex
                    ? "right"
                    : answers[index] === i
                      ? "wrong"
                      : undefined
                }
              >
                <kbd>{String.fromCharCode(97 + i)}</kbd>
                {o}
                {answered && i === q.correctIndex && <Check size={16} />}
              </button>
            ))}
          </div>
        </fieldset>
        {answered && (
          <div role="status" className="studio-proof">
            <p>
              <b>
                {answers[index] === q.correctIndex
                  ? "Correct."
                  : "Answer: " + q.options[q.correctIndex] + "."}
              </b>{" "}
              {q.explanation}
            </p>
            <blockquote lang="de">
              <mark>{q.proofQuoteDe}</mark>
            </blockquote>
            {index < 3 ? (
              <TouchButton className="save" onClick={() => go(index + 1)}>
                Next question
              </TouchButton>
            ) : (
              <div className="studio-row">
                <strong>Passage complete · {score} / 4</strong>
                <button
                  onClick={() => {
                    go(0);
                    setAnswers([]);
                  }}
                >
                  Retry
                </button>
                <TouchButton
                  className="save"
                  onClick={() => {
                    title.current?.scrollIntoView({ block: "start" });
                    next();
                  }}
                >
                  Next passage
                </TouchButton>
              </div>
            )}
          </div>
        )}
      </section>
      <Disclosure
        className="panel studio-glossary"
        title={"Glossary · " + p.glossary.length + " words"}
      >
        {p.glossary.map((word) => {
          const draft = { ...word, level: p.level };
          const key = cardKey(draft);
          const added = saved.has(key);
          const term = [word.gender, word.german].filter(Boolean).join(" ");
          return (
            <div className="studio-word" key={key}>
              <div>
                <strong lang="de">
                  {word.gender && (
                    <span className="article" data-gender={word.gender}>
                      {word.gender}
                    </span>
                  )}
                  {word.german} {word.caseHint}
                </strong>
                <Speaker text={term} label={"Listen to " + term} />
                <p>
                  {word.english}
                  {word.plural && " · Pl. " + word.plural}
                </p>
              </div>
              <button
                disabled={added}
                onClick={() =>
                  update((prev) =>
                    prev.customCards.some((c) => cardKey(c) === key)
                      ? prev
                      : {
                          ...prev,
                          customCards: [customCard(draft), ...prev.customCards],
                        },
                  )
                }
              >
                {added ? (
                  <>
                    <Check size={14} />
                    In deck
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    Add to deck
                  </>
                )}
              </button>
            </div>
          );
        })}
      </Disclosure>
    </>
  );
}
