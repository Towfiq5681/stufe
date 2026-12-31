import TouchButton from "@/components/TouchButton";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import {
  activeMistakes,
  categories,
  countsFor,
  capture,
  type Category,
  type MistakeEntry,
} from "@/lib/mistakes";
import { useProgress } from "@/lib/use-progress";
import { springBouncy, fade } from "@/lib/motion";
import { matches } from "./GymControls";
import Speaker from "./Speaker";

const filters = ["All", ...(Object.keys(categories) as Category[])] as const;
function listen(item: MistakeEntry) {
  return (
    <Speaker
      label="Hear correction"
      text={
        item.source === "grammar"
          ? item.prompt.replace("___", item.correctAnswer)
          : item.correctAnswer
      }
    />
  );
}
function SmartFix({
  queue,
  finish,
}: {
  queue: MistakeEntry[];
  finish: () => void;
}) {
  const { update } = useProgress();
  const [index, next] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const current = queue[index];
  if (!current)
    return (
      <section className="panel fix">
        <h2>Smart Fix complete</h2>
        <p>
          {score} of {queue.length} resolved.{" "}
          {score < queue.length
            ? "The rest are ready for another round."
            : "All clear for this round."}
        </p>
        <TouchButton className="save" onClick={finish}>
          Back to Fehlerbuch
        </TouchButton>
      </section>
    );
  const right = matches(answer, current.correctAnswer);
  return (
    <form
      className="panel fix"
      onSubmit={(e) => {
        e.preventDefault();
        if (checked) {
          next(index + 1);
          setChecked(false);
          setAnswer("");
          return;
        }
        if (!answer.trim()) return;
        setChecked(true);
        if (right) setScore(score + 1);
        update((p, stamp) => {
          const old = p.mistakes.find((m) => m.id === current.id);
          if (!old || old.resolved || old.lastMissedAt !== current.lastMissedAt)
            return p;
          return {
            ...p,
            mistakes: right
              ? p.mistakes.map((m) =>
                  m === old ? { ...m, resolved: true } : m,
                )
              : capture(
                  p.mistakes,
                  [
                    {
                      ...old,
                      key: old.id.slice(old.source.length + 1),
                      userAnswer: answer,
                      right: false,
                    },
                  ],
                  stamp,
                ),
          };
        });
      }}
    >
      <div className="fix-line">
        <strong>Smart Fix · {categories[current.category]}</strong>
        <span className="num">
          {index + 1} / {queue.length}
        </span>
      </div>
      <p>
        {current.source === "grammar"
          ? "Fill in the blank."
          : current.source === "ai_grader"
            ? "Correct the German."
            : current.source === "verb"
              ? "Conjugate in the third person singular."
              : current.source === "sentence" || current.source === "dictation"
                ? "Rebuild the German sentence."
                : "Recall the German, including any article."}
      </p>
      <h2>{current.prompt}</h2>
      <input
        aria-label="Your answer"
        lang="de"
        autoComplete="off"
        spellCheck={false}
        required
        readOnly={checked}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
      {checked && (
        <div role="status">
          <strong className={right ? "fix-good" : "fix-miss"}>
            {right ? "Correct · Resolved" : "Review again"}
          </strong>
          <p lang="de">
            {current.correctAnswer} {listen(current)}
          </p>
          <p>{current.ruleNote}</p>
        </div>
      )}
      <div className="fix-line">
        <TouchButton type="button" className="reset" onClick={finish}>
          End drill
        </TouchButton>
        <TouchButton className="save" disabled={!answer.trim()}>
          {checked
            ? index + 1 === queue.length
              ? "See results"
              : "Next"
            : "Check answer"}
        </TouchButton>
      </div>
    </form>
  );
}
export default function MistakeNotebook({
  entries,
}: {
  entries: MistakeEntry[];
}) {
  const { update } = useProgress();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [queue, setQueue] = useState<MistakeEntry[]>([]);
  const reduce = useReducedMotion();
  const active = activeMistakes(entries),
    counts = countsFor(active);
  const items = active.filter((m) => filter === "All" || m.category === filter);
  if (queue.length)
    return <SmartFix queue={queue} finish={() => setQueue([])} />;
  return (
    <section className="notebook">
      <header className="fix-line">
        <select
          aria-label="Mistake category"
          className="mistake-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
        >
          {filters.map((k) => (
            <option key={k} value={k}>
              {k === "All" ? "All mistakes" : categories[k]} (
              {k === "All" ? active.length : (counts.get(k) ?? 0)})
            </option>
          ))}
        </select>
        <TouchButton
          className="save"
          disabled={!items.length}
          onClick={() => setQueue(items.slice(0, 10))}
        >
          Drill my mistakes <ArrowRight size={16} />
        </TouchButton>
      </header>
      <p className="text-sm text-secondary mb-3">
        Mistake notebook (Fehlerbuch) · Most frequent misses first
      </p>
      {!items.length && (
        <div className="panel">
          <strong>
            {active.length
              ? "No active mistakes in this category"
              : "No active mistakes"}
          </strong>
          <p>Missed cards and drills appear here automatically.</p>
        </div>
      )}
      <div className="fix-list">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((m) => (
            <motion.article
              layout="position"
              key={m.id}
              className="panel fix"
              exit={{
                opacity: 0,
                scale: reduce ? 1 : 0.98,
                pointerEvents: "none",
              }}
              transition={{ ...springBouncy, opacity: fade }}
            >
              <div className="fix-line">
                <strong>
                  {m.level} · {categories[m.category]}
                </strong>
                {m.count > 1 && <span className="num">×{m.count}</span>}
              </div>
              {m.source !== "ai_grader" && <p>{m.prompt}</p>}
              <div className="fix-pair">
                <del className="fix-miss">{m.userAnswer}</del>
                <ArrowRight aria-hidden size={16} />
                <strong lang="de" className="fix-good">
                  {m.correctAnswer}
                </strong>
                {listen(m)}
              </div>
              <p>{m.ruleNote}</p>
              <TouchButton
                className="reset"
                onClick={() =>
                  update((p) => ({
                    ...p,
                    mistakes: p.mistakes.map((row) =>
                      row.id === m.id ? { ...row, resolved: true } : row,
                    ),
                  }))
                }
              >
                <Check size={16} /> Mark resolved
              </TouchButton>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
