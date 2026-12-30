"use client";
import AnimatedNumber from "./AnimatedNumber";

import { StudyLink as Link } from "./OfflineSupport";
import { ArrowRight, CircleCheck, Clock3 } from "lucide-react";
import { useState } from "react";
import type { course } from "@/data/lessons";
import { useProgress } from "@/lib/use-progress";

const levels = ["A1", "A2", "B1", "B2"];

const stageNames = ["Foundation", "Elementary", "Intermediate", "Pro & Exam Mastery"];

export default function CourseIndex({ lessons }: { lessons: typeof course }) {
  const { state } = useProgress();
  const [selection, setIndex] = useState<number | null>(null);
  const last = lessons.find((l) => l.id === state?.progress.lastLessonId);
  const index = selection ?? levels.indexOf(last?.level ?? "A1");
  const stage = lessons.filter((l) => l.level === levels[index]);
  const ids = state?.progress.completedLessonIds ?? [];
  const upNext = stage.find((lesson) => !ids.includes(lesson.id));
  const totalDone = lessons.filter((l) => ids.includes(l.id)).length;
  const done = stage.filter((l) => ids.includes(l.id)).length;
  return (
    <>
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h1>Learn German</h1>
        <div className="overall-course">
          <p className="text-sm text-secondary" aria-live="polite">
            <strong className="num text-accent"><AnimatedNumber value={totalDone} /> / {lessons.length}</strong> lessons completed
          </p>
          <div className="score-track" role="progressbar" aria-label="Overall course progress"
            aria-valuenow={totalDone} aria-valuemin={0} aria-valuemax={lessons.length}>
            <span style={{ transform: "scaleX(" + totalDone / lessons.length + ")" }} />
          </div>
        </div>
      </header>
      <div className="practice-tabs course-tabs" role="tablist" aria-label="Course level">
        {levels.map((level, i) => (
          <button key={level} role="tab" id={"level-" + level}
            aria-selected={i === index} aria-controls="stage-lessons"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              const keys: Record<string, number> = {
                ArrowRight: (i + 1) % 4, ArrowLeft: (i + 3) % 4, Home: 0, End: 3,
              };
              if (!Object.hasOwn(keys, e.key)) return;
              e.preventDefault();
              setIndex(keys[e.key]);
              document.getElementById("level-" + levels[keys[e.key]])?.focus();
            }}>
            {level}
          </button>
        ))}
      </div>
      <section role="tabpanel" id="stage-lessons" aria-labelledby={"level-" + levels[index]}>
        <div className="course-progress">
          <div className="flex flex-wrap justify-between items-baseline gap-2">
            <h2>{levels[index]} {stageNames[index]}</h2>
            <span><span className="num">{done} / {stage.length}</span> completed</span>
          </div>
          <div className="score-track" role="progressbar" aria-label="Lessons completed"
            aria-valuenow={done} aria-valuemin={0} aria-valuemax={stage.length}>
            <span style={{ transform: "scaleX(" + done / stage.length + ")" }} />
          </div>
          <small>{stage.length} lessons · {stage.reduce((n, l) => n + l.estimatedMinutes, 0)} min</small>
        </div>
        <ol className="course-list">
          {stage.map((l) => {
            const complete = ids.includes(l.id);
            const resume = !complete && state?.progress.lastLessonId === l.id;
            return (
              <li key={l.id}>
                <Link href={"/learn/" + l.id} className="panel course-row" data-next={upNext === l}>
                  <span className="course-number num">{l.level}.{l.order}</span>
                  <div>
                    <h3>{l.title}</h3>
                    <p>{l.subtitle}</p>
                  </div>
                  <span className="course-meta">
                    {upNext === l && <span className="next-badge">Up next</span>}
                    <span className="course-time num"><Clock3 size={14} />{l.estimatedMinutes} min</span>
                  </span>
                  <span className="course-action">
                    {complete && <CircleCheck size={17} aria-label="Completed" />}
                    {complete ? "Review" : resume ? "Resume" : "Start"}
                    {!complete && <ArrowRight size={16} />}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
