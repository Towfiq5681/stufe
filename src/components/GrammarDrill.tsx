"use client";
import ToolPanel from "./ToolPanel";
import { useRef } from "react";
import TouchButton from "@/components/TouchButton";
import { grammarCategory, type RecordDrill } from "@/lib/mistakes";
import { LevelSelect, Switch } from "./SegmentedControl";
import { useSearchParams } from "next/navigation";
import { warmups } from "@/data/lessons/practice";
import { StudyLink as Link } from "./OfflineSupport";
import { requestAi } from "./AiFeedback";
import { useProgress } from "@/lib/use-progress";
import type { GeneratedDrill } from "@/lib/ai-schema";
import type { CEFRLevel } from "@/types/learning";
import { GermanInput, matches } from "./GymControls";
import Speaker from "./Speaker";
import { useEffect, useEffectEvent, useState } from "react";
import { ArrowRight, CheckCircle2, CircleX } from "lucide-react";
import { grammarSeed } from "@/data/grammar-seed";
import type { GrammarStats } from "@/types/learning";
import type { LevelFilter } from "@/types/srs";

function lessonTopics(level: CEFRLevel) {
  return Object.keys(warmups).filter((name) => warmups[name].level === level);
}

const topics = {
  A1: [
    "Articles & Cases",
    "Personal Pronouns",
    "Verb Position",
    "Present Tense",
    "Negation",
    "Separable Verbs",
  ],
  A2: lessonTopics("A2"),
  B1: [
    ...lessonTopics("B1"),
    "Weil / Dass / Obwohl",
    "Adjective Endings",
    "Konjunktiv II",
    "Infinitives with zu",
  ],
  B2: [
    "Konjunktiv I & II",
    "Nomen-Verb-Verbindungen",
    "Nominalization",
    ...lessonTopics("B2"),
    "Participles as Adjectives",
    "Paired Connectors",
  ],
};
export default function GrammarDrill({
  active,
  stats,
  initialLevel,
  save,
}: {
  active: boolean;
  stats: GrammarStats;
  initialLevel?: CEFRLevel;
  save: RecordDrill;
}) {
  const generator = useRef<HTMLDialogElement>(null);
  const requested = useSearchParams().get("topic") ?? "";
  const initialTopic = Object.hasOwn(warmups, requested) ? requested : "";
  const lessonLevel = warmups[initialTopic]?.level;
  const [level, setLevel] = useState<LevelFilter>(
    initialLevel ?? lessonLevel ?? "All",
  );
  const [index, setIndex] = useState(0);
  const [format, setFormat] = useState<"Multiple choice" | "Type answer">(
    "Multiple choice",
  );
  const typed = format === "Type answer";
  const [input, setInput] = useState("");
  const [choice, setChoice] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const { userEmail } = useProgress();
  const [aiLevel, setAiLevel] = useState<CEFRLevel>(
    initialLevel ?? lessonLevel ?? "A1",
  );
  const [topic, setTopic] = useState(initialTopic);
  const [batch, setBatch] = useState<GeneratedDrill[] | null>(null);
  const [recent, setRecent] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const warmup =
    initialTopic && level === lessonLevel ? warmups[initialTopic] : null;
  const questions = batch?.map((item) => ({
    level: aiLevel,
    sentence: item.prompt.replace("_____", "___"),
    options: item.options,
    answer: item.correctIndex,
    rule: item.explanation,
  })) ?? [
    ...(warmup ? [warmup] : []),
    ...grammarSeed.filter((q) => level === "All" || q.level === level),
  ];
  const q = questions[index];
  const answered = choice !== null;
  const right = answered && choice === q?.answer;
  const attempted = index + Number(answered);
  function reset(filter: LevelFilter) {
    setIndex(0);
    setInput("");
    setChoice(null);
    setCorrect(0);
    setLevel(filter);
    setBatch(null);
    setError("");
    setTopic(filter === lessonLevel ? initialTopic : "");
    if (filter !== "All") setAiLevel(filter);
  }

  async function generate() {
    if (loading) return;
    setLoading(true);
    setError("");
    try {
      const items = await requestAi({
        mode: "generate_grammar_drills",
        level: aiLevel,
        topic: topic || undefined,
        excludePrompts: recent,
      });
      setRecent((previous) =>
        [...previous, ...items.map((item) => item.prompt)].slice(-15),
      );
      setBatch(items);
      generator.current?.close();
      setLevel(aiLevel);
      setIndex(0);
      setInput("");
      setChoice(null);
      setCorrect(0);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Couldn’t generate drills. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }
  function answer(i: number) {
    if (loading || answered || !q) return;
    const point = Number(q.answer === i);
    setChoice(i);
    setCorrect(correct + point);
    save([
      {
        source: "grammar",
        category: grammarCategory(q.rule),
        level: q.level,
        prompt: q.sentence,
        userAnswer: typed ? input : q.options[i],
        correctAnswer: q.options[q.answer],
        ruleNote: q.rule,
        right: Boolean(point),
      },
    ]);
  }
  function next() {
    if (answered && !loading) {
      setInput("");
      setChoice(null);
      setIndex(index + 1);
    }
  }
  const shortcut = useEffectEvent((e: KeyboardEvent) => {
    if (
      !active ||
      loading ||
      !q ||
      e.defaultPrevented ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.repeat ||
      (e.target instanceof HTMLElement &&
        e.target.closest("input,textarea,select,[contenteditable]"))
    )
      return;
    if (!typed && /^[1-4]$/.test(e.key)) {
      e.preventDefault();
      answer(Number(e.key) - 1);
    } else if (
      e.key === "Enter" &&
      answered &&
      !(e.target instanceof HTMLElement && e.target.closest("button,a"))
    ) {
      e.preventDefault();
      next();
    }
  });
  useEffect(() => {
    const key = (e: KeyboardEvent) => shortcut(e);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <div className="review-tools">
        <LevelSelect
          label="Grammar level"
          value={level}
          disabled={loading}
          change={(l) => {
            if (l !== level) reset(l);
          }}
        />
      </div>

      <ToolPanel title="Generate grammar drills" dialog={generator}>
        {userEmail ? (
          <div className="generator-fields">
            {level === "All" && (
              <select
                aria-label="AI drill level"
                disabled={loading}
                value={aiLevel}
                onChange={(e) => {
                  setAiLevel(e.target.value as CEFRLevel);
                  setTopic("");
                }}
              >
                {Object.keys(topics).map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            )}
            <select
              aria-label="Grammar topic"
              disabled={loading}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="">Mixed for level</option>
              {topics[aiLevel].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <TouchButton
              className="save"
              disabled={loading}
              onClick={(e) => {
                e.currentTarget.blur();
                void generate();
              }}
            >
              {loading
                ? "Generating…"
                : batch
                  ? "Generate 5 more"
                  : "Generate 5 AI drills"}
            </TouchButton>
          </div>
        ) : (
          <Link href="/login" className="ai-link">
            Sign in to generate AI drills
          </Link>
        )}
        {error && <p role="alert">{error}</p>}
      </ToolPanel>
      <section className="panel drill" aria-busy={loading}>
        {q ? (
          <>
            <div className="flex items-center justify-between text-sm text-secondary">
              <span className="level">{q.level}</span>
              {batch && (
                <span className="ai-badge">
                  <b>AI</b> {batch[index].topic}
                </span>
              )}
              <span>
                Question{" "}
                <span className="question-count">
                  {index + 1}<span>/</span>{questions.length}
                </span>
              </span>
            </div>
            {warmup && !batch && index === 0 && (
              <p className="mt-4 text-center text-sm text-secondary">
                Lesson practice · {initialTopic}
              </p>
            )}
            <h2 lang="de" aria-live="polite">
              {q.sentence.split("___")[0]}
              <span className="blank">
                {answered ? q.options[q.answer] : "\u00A0"}
              </span>
              {q.sentence.split("___")[1]}
              {answered && (
                <Speaker
                  text={
                    batch?.[index].sentenceDe ??
                    q.sentence.replace("___", q.options[q.answer])
                  }
                  label="Play completed sentence"
                />
              )}
            </h2>
            {!answered && (
              <Switch
                label="Answer format"
                items={["Multiple choice", "Type answer"] as const}
                value={format}
                change={setFormat}
              />
            )}
            {typed ? (
              <form
                className="gym-type"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (input.trim())
                    answer(matches(input, q.options[q.answer]) ? q.answer : -1);
                }}
              >
                <GermanInput
                  label="Your answer"
                  value={input}
                  change={setInput}
                  locked={loading || answered}
                  expected={answered ? q.options[q.answer] : undefined}
                />
                {!answered && (
                  <TouchButton
                    className="save"
                    disabled={loading || !input.trim()}
                  >
                    Check answer
                  </TouchButton>
                )}
              </form>
            ) : (
              <div className="options">
                {q.options.map((op, i) => (
                  <button
                    key={index + "-" + op}
                    lang="de"
                    disabled={answered || loading}
                    onClick={() => answer(i)}
                    data-result={
                      answered
                        ? i === q.answer
                          ? "right"
                          : i === choice
                            ? "wrong"
                            : undefined
                        : undefined
                    }
                  >
                    <kbd>{i + 1}</kbd>
                    {op}
                    {answered && i === q.answer ? (
                      <CheckCircle2 size={19} />
                    ) : answered && i === choice ? (
                      <CircleX size={19} />
                    ) : null}
                  </button>
                ))}
              </div>
            )}
            <div aria-live="polite">
              {answered ? (
                <div className="fold result-fold">
                  <div>
                    <div className="feedback" data-verdict={right ? "right":"wrong"} data-answered="true">
                      <p>
                        <strong>{right ? "Correct." : "Incorrect."}</strong>{" "}
                        {typed &&
                          right &&
                          q.options[q.answer]
                            .split(/\s+/)
                            .some(
                              (word, i) =>
                                /^[A-ZÄÖÜ]/.test(word) &&
                                word[0] !== input.trim().split(/\s+/)[i]?.[0],
                            ) &&
                          "Check capitalization in the model answer. German nouns always start with a capital letter. "}
                        {q.rule}
                      </p>
                      <TouchButton
                        className="save"
                        disabled={loading}
                        onClick={next}
                      >
                        {attempted === questions.length ? "Results" : "Next"}
                        <ArrowRight size={16} />
                      </TouchButton>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="feedback-hint">
                  {typed ? (
                    "Press Enter to check your answer."
                  ) : (
                    <>
                      Choose an answer or press <kbd>1–4</kbd>. Press{" "}
                      <kbd>Enter</kbd> to continue.
                    </>
                  )}
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="term">
            <h2>Session complete</h2>
            <p className="mb-6">
              <span className="num">
                {correct} / {attempted}
              </span>{" "}
              correct
            </p>
            {!batch && (
              <TouchButton
                className="save"
                disabled={loading}
                onClick={() => reset(level)}
              >
                Practice again
              </TouchButton>
            )}
          </div>
        )}
      </section>
      <div className="counts session-counts">
        <span>
          Session{" "}
          <b>
            {correct}/{attempted}
          </b>{" "}
          correct
        </span>
        <span>
          <b>{stats.attempted}</b> all time
        </span>
      </div>
      {batch && (
        <button
          className="ai-link"
          disabled={loading}
          onClick={() => reset("All")}
        >
          Back to built-in 40
        </button>
      )}
    </>
  );
}
