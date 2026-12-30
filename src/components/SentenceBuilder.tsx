import TouchButton from "@/components/TouchButton";
import { type RecordDrill } from "@/lib/mistakes";
import { LayoutGroup } from "motion/react";
import * as motion from "motion/react-m";
import { touchMotion } from "@/lib/motion";
import { LevelSelect } from "./SegmentedControl";
import { Check } from "lucide-react";
import { useState } from "react";
import { sentences } from "@/data/sentence-builder";
import type { LevelFilter } from "@/types/srs";
import Speaker from "./Speaker";

// A repeatable permutation keeps chips stable during hydration and progress updates.
function scramble(size: number, seed: number) {
  const order = Array.from({ length: size }, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order.every((n, i) => n === i)) order.reverse();
  return order;
}

export default function SentenceBuilder({
  initialLevel,
  save,
}: {
  initialLevel?: LevelFilter;
  save: RecordDrill;
}) {
  const [level, setLevel] = useState<LevelFilter>(initialLevel ?? "All");
  const [index, setIndex] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const list = sentences.filter((s) => level === "All" || s.level === level);
  const item = list[index],
    { chips } = item;
  const bank = scramble(chips.length, sentences.indexOf(item) + 1).filter(
    (i) => !placed.includes(i),
  );
  const target = chips.join(" ");
  const right = placed.map((i) => chips[i]).join(" ") === target;
  function reset() {
    setPlaced([]);
    setChecked(false);
  }
  function chip(i: number, inSlot: boolean) {
    return (
      <motion.button
        layout
        layoutId={"chip-" + i}
        {...touchMotion}
        type="button"
        lang="de"
        key={i}
        disabled={checked}
        onClick={() => {
          setPlaced(inSlot ? placed.filter((n) => n !== i) : [...placed, i]);
        }}
      >
        {chips[i]}
      </motion.button>
    );
  }
  return (
    <>
      <div className="gym-row">
        <LevelSelect
          value={level}
          change={(l) => {
            if (level !== l) {
              setLevel(l);
              setIndex(0);
              reset();
            }
          }}
        />
        <span className="num">
          {index + 1} / {list.length}
        </span>
      </div>
      <section className="panel gym-card">
        <span className="gym-tag">
          {item.level} · {item.rule}
        </span>
        <h2>{item.english}</h2>
        <p>Build the target order. Tap a placed phrase to return it.</p>
        <LayoutGroup id={"sentence-" + sentences.indexOf(item)}>
          <div
            role="group"
            aria-label="Your sentence"
            className="gym-slot"
            data-result={checked ? (right ? "correct" : "wrong") : undefined}
          >
            {checked && right && (
              <Check
                className="sentence-check"
                aria-hidden
                size={20}
                strokeWidth={3}
              />
            )}
            {placed.length ? (
              placed.map((i) => chip(i, true))
            ) : (
              <span>Start with a phrase below</span>
            )}
          </div>
          <div role="group" aria-label="Available phrases" className="gym-bank">
            {bank.map((i) => chip(i, false))}
          </div>
        </LayoutGroup>
        <div className="gym-actions">
          <TouchButton
            className="gym-reset"
            disabled={!placed.length}
            onClick={reset}
          >
            Reset
          </TouchButton>
          {checked ? (
            <TouchButton
              className="save"
              onClick={() => {
                reset();
                setIndex((index + 1) % list.length);
              }}
            >
              {index + 1 === list.length ? "Start again" : "Next sentence"}
            </TouchButton>
          ) : (
            <TouchButton
              className="save"
              disabled={!!bank.length}
              onClick={() => {
                setChecked(true);
                save([
                  {
                    source: "sentence",
                    category: "word_order",
                    level: item.level,
                    prompt: item.english,
                    userAnswer: placed.map((i) => chips[i]).join(" "),
                    correctAnswer: target,
                    ruleNote: item.explanation,
                    right,
                  },
                ]);
              }}
            >
              Check answer
            </TouchButton>
          )}
        </div>
        {checked && (
          <div role="status" className="gym-note">
            <strong>{right ? "Correct" : "Target order"}</strong>
            <p lang="de">
              {target} <Speaker text={target} label="Play target sentence" />
            </p>
            {item.explanation}
          </div>
        )}
      </section>
    </>
  );
}
