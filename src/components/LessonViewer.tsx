"use client";

import TouchButton from "@/components/TouchButton";
import Reveal from "./Reveal";
import { useEffect, useRef, useState } from "react";
import StudyLinks from "./StudyLinks";
import { StudyLink as Link } from "./OfflineSupport";
import { ArrowLeft, ArrowRight, Check, CircleCheck, RotateCcw, Volume2 } from "lucide-react";
import type { Lesson, LessonCell } from "@/data/lessons/types";
import { useProgress } from "@/lib/use-progress";
import { examModules } from "@/types/learning";
import { warmups } from "@/data/lessons/practice";
import { speakReply } from "@/lib/speech";
import Speaker from "./Speaker";

function AlphabetBoard({ letters }: { letters: NonNullable<Lesson["sections"][number]["alphabet"]> }) {
  const [active, setActive] = useState<{letter:string;turn:number}>();
  const turn = useRef(0);
  const [error, setError] = useState(false);
  const timer = useRef<number>(undefined);
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => () => {
    clearTimeout(timer.current);
    current.current = null;
  }, []);

  function play(letter: string, spokenText: string, size = 1) {
    clearTimeout(timer.current);
    current.current = null;
    const speech = speakReply(spokenText, "de", 0.9);
    setError(!speech);
    setActive(speech ? {letter,turn:++turn.current} : undefined);
    if (!speech) return;
    current.current = speech;
    function finish() {
      if (current.current !== speech) return;
      clearTimeout(timer.current);
      current.current = null;
      setActive(undefined);
    }
    speech.onend = finish;
    speech.onerror = event => {
      if (current.current === speech && !["canceled", "interrupted"].includes(event.error)) {
        setError(true);
      }
      finish();
    };
    // Some speech engines omit end events after an interruption.
    timer.current = window.setTimeout(finish, 2500 * size);
  }

  return (
    <>
      <table className="letter-groups" aria-label="Alphabet listening groups">
        <tbody>
          {[letters.slice(0, 7), letters.slice(7, 14), letters.slice(14, 20), letters.slice(20, 26)].map(group => {
            const label = group.map(([letter]) => letter).join(" ");
            const speech = group.map(([, , phonetic]) => phonetic).join(", ");
            return (
              <tr key={label}>
                <th scope="row" lang="de">
                  <span>{group.map(([letter]) => <span key={letter}>{letter}</span>)}</span>
                </th>
                <td>
                  <button type="button" className="speaker" aria-label={"Hear German letters " + label}
                    data-playing={active?.letter === label} onClick={() => play(label, speech, group.length)}>
                    <Volume2 size={17} aria-hidden />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-3 mb-2 text-sm text-secondary" role="status">
        {error ? "Audio unavailable. Check your device’s German speech voice." : "Tap any letter to hear it"}
      </p>
      <div className="alphabet-grid" role="group" aria-label="German alphabet">
        {letters.map(([letter, name, spokenText]) => (
          <TouchButton pop type="button" key={letter} aria-label={`Hear German letter ${letter} ${name}`}
            data-special={"ÄÖÜß".includes(letter)} data-playing={active?.letter === letter} onClick={() => play(letter, spokenText)}>
            {active?.letter === letter && <span className="sound-ring" aria-hidden key={active.turn} />}
            <strong lang="de">{letter}</strong>{" "}
            <small lang="de">{name}</small>
          </TouchButton>
        ))}
      </div>
    </>
  );
}

function CellContent({ cell }: { cell: LessonCell }) {
  if (typeof cell === "string") return cell;
  if ("nominative" in cell) {
    return <><b data-gender={cell.nominative}>{cell.nominative}</b>{cell.noun && " " + cell.noun}</>;
  }
  return (
    <div className="sound-list" lang="de">
      {cell.sounds.map(word => (
        <span key={word}>{word}<Speaker text={word} label={"Listen to " + word} /></span>
      ))}
    </div>
  );
}

function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let length = 0;
    const measure = () => {

      const fraction = length > 0 ? Math.min(1, Math.max(0, scrollY / length)) : 1;
      if (bar.current) bar.current.style.transform = "scaleX(" + fraction + ")";
    };
    // The mobile header grows when the offline notice or larger text wraps.
    const topbar = bar.current?.parentElement;
    const header = document.querySelector<HTMLElement>("aside:has(.brand-row)");
    const resize = () => {
      length = document.documentElement.scrollHeight - innerHeight;
      if (header) topbar?.style.setProperty("--header-height", header.offsetHeight + "px");
      measure();
    };
    const observer = new ResizeObserver(resize);
    if (header) observer.observe(header);
    observer.observe(document.body);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", resize);
    resize();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <div className="reading-track" aria-hidden><div ref={bar} /></div>;
}

function Checkpoint({ questions }: { questions: Lesson["checkpoint"] }) {
  const [answers, setAnswers] = useState<number[]>([]);

  const score = answers.filter((answer, n) => questions[n].correctIndex === answer).length;
  const [step, setStep] = useState(0);
  const question = questions[step];
  const answered = answers.length > step;
  const last = step === questions.length - 1;
  return (
    <section className="panel checkpoint">
      <div className="flex items-center justify-between">
        <h2>3. Checkpoint</h2>
        <span className="num">{step + 1} / {questions.length}</span>
      </div>
      <fieldset key={step}>
        <legend>{question.prompt}</legend>
        <div className="options">
          {question.options.map((option, n) => (
            <button key={option} disabled={answered}
              data-result={answered && n === question.correctIndex ? "right" :
                answers[step] === n ? "wrong" : undefined}
              onClick={() => setAnswers([...answers, n])}>
              <kbd>{n + 1}</kbd>{option}
              {answered && n === question.correctIndex && <Check size={17} />}
            </button>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite">
        {answered && (
          <div className="fold result-fold">
            <div>
              <div className="feedback" data-answered="true">
                <p><strong>{answers[step] === question.correctIndex ? "Correct." : "Answer: " + question.options[question.correctIndex] + "."}</strong>{" "}
                  {question.explanation}
                  {last && <b className="num block mt-2">{score} / {questions.length} correct</b>}
                </p>
                <TouchButton className="save" onClick={() => {
                  if (last) setAnswers([]);
                  setStep(last ? 0 : step + 1);
                }}>
                  {last ? <>Retry <RotateCcw size={15} /></> : <>Next question <ArrowRight size={16} /></>}
                </TouchButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function LessonViewer({ lesson, nextId, passageTitle }: { passageTitle:string; lesson: Lesson; nextId?: string }) {
  const { id, level, order, title, estimatedMinutes, objective, sections, examples,
    dialogue, commonMistake, checkpoint } = lesson;
  const { state, update, unsaved, userEmail, syncState } = useProgress();
  const exam = examModules.find((name) => name === lesson.nextPractice.drillTopic);
  const examHref = exam ? "/practice?exam=" + encodeURIComponent(exam) : null;
  const [english, setEnglish] = useState(false);
  const complete = state?.progress.completedLessonIds.includes(id);
  const visited = useRef<string | null>(null);
  const ready = !!state && (!userEmail || syncState === "synced");
  useEffect(() => {
    const visit = (userEmail ?? "guest") + ":" + id;
    if (!ready || visit === visited.current) return;
    visited.current = visit;
    update((p) => p.lastLessonId === id ? p : { ...p, lastLessonId: id });
  }, [ready, userEmail, update, id]);

  return (
    <article className="lesson-reader">
      <div className="lesson-topbar">
        <Link href="/learn" className="course-back"><ArrowLeft size={16} />Back to course index</Link>
        <span className="num">{level}.{order} · {estimatedMinutes} min</span>
        <ReadingProgress />
      </div>
      <header>
        <h1>{title}</h1>
        <p>{objective}</p>
      </header>
      <h2 className="chapter">1. Core lesson</h2>
      {sections.map(({ heading, explanation, alphabet, table, bullets }) => (
        <section className="panel" key={heading}>
          <h2>{heading}</h2>
          <p>{explanation}</p>
          {alphabet && <AlphabetBoard letters={alphabet} />}
          {table && (
            <div className="lesson-table" tabIndex={0} role="region" aria-label={heading}>
              <table data-sounds={id==="a1-01"} className={table.stackOnMobile ? "wide-table stacked-model" : table.headers.length > 3 ? "wide-table" : undefined}>
                <thead><tr>{table.headers.map((h, col) => <th key={h} scope="col">{id==="a1-01" && col===1 ? <span className="sound-heading">{h}<span>Audio</span></span> : h}</th>)}</tr></thead>
                <tbody>{table.rows.map((row, i) => (
                  <tr key={i}>{row.map((cell, j) => (
                    <td key={j} data-heading={table.headers[j]}><CellContent cell={cell} /></td>
                  ))}</tr>
                ))}</tbody>
              </table>
            </div>
          )}
          {bullets && <ul>{bullets.map(b => <li key={b}>{b}</li>)}</ul>}
        </section>
      ))}
      <section className="panel">
        <h2>Examples</h2>
        {examples.map(({ de, en, note }, i) => (
          <div className="lesson-line" key={de}>
            <div><strong lang="de">{de}</strong><p>{en}</p>{note && <small>{note}</small>}</div>
            <Speaker text={de} label={"Play example " + (i + 1)} />
          </div>
        ))}
      </section>
      <h2 className="chapter">2. Dialogue</h2>
      <section className="panel">
        <div className="lesson-heading">
          <h2>{dialogue.title}</h2>
          <button aria-pressed={english} onClick={() => setEnglish(!english)}>
            {english ? "Hide" : "Show"} English
          </button>
        </div>
        {dialogue.lines.map(({ speaker, de, en }, i) => (
          <div className="lesson-line" key={i}>
            <div>
              <small>{speaker}</small>
              <strong lang="de">{de}</strong>
              <Reveal open={english}><p>{en}</p></Reveal>
            </div>
            <Speaker text={de} label={"Play dialogue line " + (i + 1)} />
          </div>
        ))}
      </section>
      <section className="panel mistake">
        <h2>Common mistake</h2>
        <p><s>{commonMistake.wrong}</s></p>
        <strong>{commonMistake.right}</strong>
        <p>{commonMistake.why}</p>
      </section>
      <Checkpoint questions={checkpoint} />
      {lesson.nextPractice.drillTopic && warmups[lesson.nextPractice.drillTopic]?.level === level && (
        <Link className="course-back" href={"/practice?topic=" + encodeURIComponent(lesson.nextPractice.drillTopic)}>
          Practice {lesson.nextPractice.drillTopic} <ArrowRight size={16} />
        </Link>
      )}
      {examHref && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 mt-3">
          {nextId && <Link className="course-back" href={examHref}>
            Practice {exam} <ArrowRight size={16} />
          </Link>}
          <a href="https://www.goethe.de/de/spr/prf/ueb/pb2.html" target="_blank" rel="noopener noreferrer" className="course-back underline">
            Goethe-Institut practice materials
          </a>
        </div>
      )}
      <section className="panel apply-lesson">
        <h2>Apply this lesson</h2>
        <StudyLinks passageTitle={passageTitle} id={id} level={level} />
      </section>
      {unsaved && <p role="alert">Your progress could not be saved on this device.</p>}
      <footer>
        <TouchButton className="save lesson-completion" data-complete={!!complete} disabled={complete || !state} onClick={() =>
          update(p => p.completedLessonIds.includes(id) ? p : {
            ...p, lastLessonId: id, completedLessonIds: [...p.completedLessonIds, id].sort(),
          })}>
          <CircleCheck size={18} />{complete ? "Lesson completed" : "Mark lesson complete"}
        </TouchButton>
        <Link href={nextId ? "/learn/" + nextId : examHref ?? "/learn"}>
          {nextId ? "Next lesson" : examHref ? "Goethe B2 exam" : "Course index"} <ArrowRight size={17} />
        </Link>
      </footer>
    </article>
  );
}
