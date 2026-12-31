"use client";
import { SlidersHorizontal } from "lucide-react";
import { newCardLimits } from "@/types/learning";
import {celebrate} from "@/lib/owl-events";
import TouchButton from "@/components/TouchButton";
import { capture } from "@/lib/mistakes";
import { AnimatePresence, useIsPresent, useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";
import { springSheet, trackingSpring, fade } from "@/lib/motion";
import { useSwipe } from "@/lib/use-swipe";
import {
  useSpring,
  useMotionValue,
  useTransform,
  useDragControls,
} from "motion/react";
import { LevelSelect } from "./SegmentedControl";
import { useEffectEvent, useEffect, useState, useRef } from "react";
import VocabThemeFilter, { matchesTheme } from "./VocabThemeFilter";
import { CheckCircle2 } from "lucide-react";
import { caseHint } from "@/data/vocab/governance";
import Speaker, { useSpeechSupported } from "./Speaker";
import { canSpeak, speakGerman, spokenTerm } from "@/lib/speech";
import { vocabSeed } from "@/data/vocab-seed";
import {
  isNewCard,
  getDueCards,
  createInitialSchedule,
  previewIntervals,
  scheduleCard,
} from "@/lib/srs";
import { useProgress } from "@/lib/use-progress";
import {
  type LevelFilter,
  type ThemeFilter,
  type ReviewRating,
} from "@/types/srs";

const ratings = ["Again", "Hard", "Good", "Easy"];
const names = {
  noun: "Noun",
  verb: "Verb",
  adj: "Adjective",
  adverb: "Adverb",
  phrase: "Phrase",
};

export default function FlashcardSession({
  active,
  filter,
  setFilter,
  theme,
  setTheme,
  open,
}: {
  active: boolean;
  theme: ThemeFilter;
  setTheme: (theme: ThemeFilter) => void;
  filter: LevelFilter;
  setFilter: (level: LevelFilter) => void;
  open: () => void;
}) {
  const actions = useRef<HTMLDivElement>(null);
  const audioSupported = useSpeechSupported();
  const { state, update } = useProgress();

  const [revealed, setRevealed] = useState("");
  const [advance, setAdvance] = useState({ turn: 0, direction: "" });
  const [test, setTest] = useState(true);
  const [ahead, setAhead] = useState<string[]>([]);
  const [retries, setRetries] = useState<string[]>([]);
  const progress = state?.progress;
  const today = state?.today ?? "";
  const schedules = progress?.schedules ?? {};
  const cards = [...(progress?.customCards ?? []), ...vocabSeed].filter(
    (c) => (filter === "All" || c.level === filter) && matchesTheme(c, theme),
  );
  const studied = progress?.dailyNewCounts[today] ?? 0;
  const allowance =
    (progress?.newCardsPerDay ?? 20) + (progress?.dailyNewExtras[today] ?? 0);
  const due = progress
    ? getDueCards(cards, schedules, today, filter, allowance - studied)
    : [];
  const remaining = cards.filter((c) => isNewCard(schedules[c.id])).length;
  const scheduled = cards.filter(
    (c) => !isNewCard(schedules[c.id]) && schedules[c.id].dueDate > today,
  );

  const retryCards = retries.flatMap((id) =>
    cards.filter(
      (c) =>
        c.id === id &&
        schedules[id]?.lastReviewed === today &&
        schedules[id].repetitions === 0,
    ),
  );
  const available = new Map(
    ahead.length ? cards.map((c) => [c.id, c] as const) : [],
  );
  const nextAhead = ahead.find((id) => available.has(id));
  const card =
    due[0] ??
    (nextAhead ? available.get(nextAhead) : undefined) ??
    retryCards[0];

  const rated = useRef(false);
  useEffect(()=>{
    if(rated.current && !card && active) celebrate();
    rated.current=false;
  },[advance.turn,active,card]);
  const back = !!card && revealed === card.id;
  const schedule =
    card && (schedules[card.id] ?? createInitialSchedule(card.id, today));
  const intervals = schedule && previewIntervals(schedule, today);
  const reviewed = progress?.dailyReviewCounts[today] ?? 0;
  const mastered = cards.filter(
    (c) => schedules[c.id]?.intervalDays >= 21,
  ).length;

  useEffect(() => {
    if (!back || !active || !matchMedia("(max-width: 767px)").matches) return;
    // The document reserves scroll padding for the dock and voice launcher.
    actions.current?.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, [active, back]);

  function flip() {
    if (card) setRevealed(back ? "" : card.id);
  }
  function rate(rating: ReviewRating) {
    if (!active || !back || !schedule || !progress || rated.current) return;
    update((current, stamp) => ({
      ...current,
      mistakes:
        rating === 2
          ? current.mistakes
          : capture(
              current.mistakes,
              [
                {
                  source: "flashcard",
                  key: card.german,
                  level: card.level,
                  category: card.gender && test ? "gender" : "vocab",
                  prompt: card.english,
                  userAnswer:
                    card.gender && test
                      ? "Article not recalled"
                      : "Not recalled",
                  correctAnswer: spokenTerm(card),
                  ruleNote:
                    caseHint(card) ||
                    card.exampleDe ||
                    "Recall the German word with its article, if applicable.",
                  right: rating >= 3,
                },
              ],
              stamp,
            ),
      schedules: {
        ...current.schedules,
        [card.id]: scheduleCard(schedule, rating, today),
      },
      dailyNewCounts: isNewCard(current.schedules[card.id])
        ? {
            ...current.dailyNewCounts,
            [today]: (current.dailyNewCounts[today] ?? 0) + 1,
          }
        : current.dailyNewCounts,
      dailyReviewCounts: {
        ...current.dailyReviewCounts,
        [today]: (current.dailyReviewCounts[today] ?? 0) + 1,
      },
    }));
    setRevealed("");
    rated.current=true;
    setAdvance(({ turn }) => ({
      turn: turn + 1,
      direction: rating === 1 ? "left" : rating >= 3 ? "right" : "fade",
    }));
    setRetries((ids) => [
      ...ids.filter((id) => id !== card.id),
      ...(rating === 1 ? [card.id] : []),
    ]);
    setAhead((ids) => ids.filter((id) => id !== card.id));
  }
  const handleKey = useEffectEvent((e: KeyboardEvent) => {
    if (
      e.defaultPrevented ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      !active ||
      document.querySelector("dialog[open], #queue-options:popover-open") ||
      (e.target instanceof HTMLElement &&
        e.target.closest("input,textarea,select,[contenteditable]"))
    )
      return;
    if (card && e.key.toLowerCase() === "s" && canSpeak()) {
      e.preventDefault();
      if (!e.repeat) speakGerman(test && !back ? card.german : spokenTerm(card));
      return;
    }
    if (e.key === " " || e.key === "Enter") {
      if (e.target instanceof HTMLElement && e.target.closest("button,a"))
        return;
      e.preventDefault();
      if (!e.repeat) flip();
    } else if (/^[1-4]$/.test(e.key) && back) {
      e.preventDefault();
      if (!e.repeat) rate(Number(e.key) as ReviewRating);
    }
  });
  useEffect(() => {
    const key = (e: KeyboardEvent) => handleKey(e);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  if (!progress) return <p role="status">Loading review…</p>;
  return (
    <>
      <div className="queue-bar">
        <LevelSelect
          label="CEFR level"
          value={filter}
          change={(level) => {
            setFilter(level);
            setAhead([]);
            setRevealed("");
          }}
        />
        <VocabThemeFilter
          value={theme}
          custom={!!progress.customCards.length}
          onChange={(value) => {
            setTheme(value);
            setAhead([]);
            setRevealed("");
          }}
        />
        <div className="counts">
          <span>
            <b>{due.length + retryCards.length}</b> due
          </span>
          <i>·</i>
          <span>
            <b>{reviewed}</b> today
          </span>
        </div>
        <button
          className="tool-trigger"
          aria-label="Options"
          title="Options"
          popoverTarget="queue-options"
        >
          <SlidersHorizontal size={16} />
          <span>Options</span>
        </button>
        <div id="queue-options" className="queue-options panel" popover="auto">
          <label className="flex gap-2 items-center cursor-pointer">
            <input
              type="checkbox"
              checked={test}
              onChange={(e) => {
                setTest(e.target.checked);
                if (card?.gender) setRevealed("");
              }}
            />
            Test gender
          </label>
          <label>
            Daily new cap{" "}
            <select
              value={progress.newCardsPerDay}
              onChange={(event) => {
                const limit = newCardLimits.find(
                  (n) => n === Number(event.target.value),
                );
                if (limit) update((p) => ({ ...p, newCardsPerDay: limit }));
              }}
            >
              {newCardLimits.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <p>{mastered} mastered</p>
          <TouchButton
            className="save"
            onClick={(e) => {
              e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover();
              open();
            }}
          >
            + Add card
          </TouchButton>
        </div>
      </div>

      <div className="flash-stack">
        <AnimatePresence
          mode="popLayout"
          initial={false}
          custom={advance.direction}
        >
          <FlashSurface key={advance.turn + "-" + card?.id}>
            {card ? (
              <>
                <div className="flex justify-between items-center gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <b className="level">{card.level}</b>
                    {names[card.partOfSpeech]}
                    {!due.length && (ahead.length ? " · Ahead" : " · Retry")}
                  </div>
                </div>
                <FlipCard rate={rate} back={back} flip={flip}>
                  {[false, true].map((answerSide) => (
                    <div
                      key={String(answerSide)}
                      className="term flip-face"
                      data-answer={answerSide}
                      inert={answerSide !== back}
                      aria-hidden={answerSide !== back}
                    >
                      <h2 lang="de">
                        {card.gender && (answerSide || !test) && (
                          <span className="article" data-gender={card.gender}>
                            {card.gender}
                          </span>
                        )}
                        {card.german}
                        <Speaker
                          text={test && !answerSide ? card.german : spokenTerm(card)}
                          label="Play German term (S)"
                        />
                      </h2>
                      {answerSide ? (
                        <div className="answer">
                          {caseHint(card) && (
                            <span className="case-hint">{caseHint(card)}</span>
                          )}
                          {card.plural && (
                            <p className="text-secondary mt-2 text-sm">
                              Plural{" "}
                              <span lang="de" className="font-bold">
                                {card.plural === "—"
                                  ? "—"
                                  : "die " + card.plural}
                              </span>
                            </p>
                          )}
                          <p className="text-xl font-semibold mt-4 text-accent">
                            {card.english}
                          </p>
                          {(card.exampleDe || card.exampleEn) && (
                            <div className="example">
                              <p lang="de">
                                {card.exampleDe}
                                <Speaker
                                  text={card.exampleDe}
                                  label="Play example sentence"
                                />
                              </p>
                              <p className="text-secondary mt-1">
                                {card.exampleEn}
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-secondary mt-4 text-sm">
                          {test && card.gender
                            ? "Recall the article and meaning."
                            : "Recall the meaning."}
                        </p>
                      )}
                    </div>
                  ))}
                </FlipCard>
                <motion.div
                  layout="position"
                  transition={springSheet}
                  ref={actions}
                  className="card-actions"
                >
                  {back && intervals ? (
                    <div className="rating-row">
                      {ratings.map((title, i) => {
                        const rating = (i + 1) as ReviewRating;
                        return (
                          <TouchButton pop key={title} onClick={() => rate(rating)}>
                            <kbd>{rating}</kbd>
                            {title}
                            <small>{intervals[rating]}</small>
                          </TouchButton>
                        );
                      })}
                    </div>
                  ) : (
                    <TouchButton className="save reveal" onClick={flip}>
                      Show answer <kbd>Space</kbd>
                    </TouchButton>
                  )}
                </motion.div>
              </>
            ) : (
              <div className="term">
                <CheckCircle2 className="mb-4 text-accent" size={32} />
                <h2>
                  {!cards.length
                    ? "No cards in this pack"
                    : remaining > 0 && studied >= allowance
                      ? "New-card limit reached"
                      : "All caught up"}
                </h2>
                <p className="my-4 text-secondary">
                  <b className="num">{reviewed}</b>{" "}
                  {reviewed === 1 ? "review" : "reviews"} today across all
                  packs.
                </p>
                <div className="flex gap-4 flex-wrap items-center justify-center">
                  {remaining > 0 && studied >= allowance && (
                    <TouchButton
                      className="save"
                      onClick={() =>
                        update({
                          ...progress,
                          dailyNewExtras: {
                            ...progress.dailyNewExtras,
                            [today]: studied - progress.newCardsPerDay + 10,
                          },
                        })
                      }
                    >
                      Study <span className="num">10</span> more new cards
                    </TouchButton>
                  )}
                  {scheduled.length > 0 && (
                    <button
                      className={remaining > 0 ? "reset" : "save"}
                      onClick={() =>
                        setAhead(
                          scheduled
                            .sort((a, b) =>
                              (schedules[a.id]?.dueDate ?? "").localeCompare(
                                schedules[b.id]?.dueDate ?? "",
                              ),
                            )
                            .map((c) => c.id),
                        )
                      }
                    >
                      Review ahead
                    </button>
                  )}
                  <button onClick={open}>Add card</button>
                </div>
              </div>
            )}
          </FlashSurface>
        </AnimatePresence>
      </div>
      <p className="text-center mt-4 text-sm text-secondary">
        <span className="num">
          {studied} / {allowance}
        </span>{" "}
        new cards today
      </p>
      {card && (
        <p className="text-center text-secondary text-sm mt-5 hidden sm:block">
          <kbd>Space</kbd> or <kbd>Enter</kbd> to flip{" "}
          <span className="mx-2">·</span> <kbd>1–4</kbd> to rate
          {audioSupported && (
            <>
              <span className="mx-2">·</span>
              <kbd>S</kbd> to listen
            </>
          )}
        </p>
      )}
    </>
  );
}

// popLayout needs the actual section ref to remove the outgoing card from flow.
function FlashSurface({
  children,
  ref,
}: {
  children: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
}) {
  const present = useIsPresent();
  const reduced = useReducedMotion();
  return (
    <motion.section
      initial={{ opacity: 0.7, scale: reduced ? 1 : .985 }}
      animate={{ opacity: 1, scale: 1 }}
      variants={{
        leave: (direction: string) => ({
          x: reduced
            ? 0
            : direction === "left"
              ? -24
              : direction === "right"
                ? 28
                : 0,
          opacity: 0,
          pointerEvents: "none" as const,
        }),
      }}
      exit="leave"
      transition={{ ...springSheet, opacity: fade }}
      className="panel flash"
      ref={ref}
      inert={!present}
      tabIndex={-1}
      aria-label="Current flashcard"
    >
      {children}
    </motion.section>
  );
}

function FlipCard({
  rate,
  back,
  flip,
  children,
}: {
  back: boolean;
  flip: () => void;
  rate: (rating: ReviewRating) => void;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const present = useIsPresent();
  const controls = useDragControls();
  const swipe = useMotionValue(0);
  const rotate = useTransform(swipe, (value) => value / 35);
  const left = useTransform(swipe, [-38, 0], [1, 0]);
  const right = useTransform(swipe, [0, 38], [0, 1]);
  const { dragged, handlers } = useSwipe("x", (direction) => {
    if (present && back) rate(direction < 0 ? 1 : 3);
  });
  const x = useSpring(0, trackingSpring),
    y = useSpring(0, trackingSpring);
  function reset() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.div
      {...handlers}
      drag={back ? "x" : false}
      dragControls={controls}
      dragListener={false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={reduced ? 0 : 0.35}
      style={{ x: swipe, rotate: reduced ? 0 : rotate }}
      className="flip-stage"
      data-back={back}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerMove={(e) => {
        if (e.buttons) return reset();
        if (
          reduced ||
          e.pointerType === "touch" ||
          !matchMedia("(hover: hover)").matches
        )
          return;
        const b = e.currentTarget.getBoundingClientRect();
        x.set(2 - (4 * (e.clientY - b.top)) / b.height);
        y.set((4 * (e.clientX - b.left)) / b.width - 2);
      }}
    >
      <button
        type="button"
        className="flip-target"
        aria-label={back ? "Show question" : "Flip flashcard"}
        onPointerDown={(event) => {
          if (back && event.button === 0) controls.start(event);
        }}
        onClick={(event) => {
          if (!event.detail || !dragged.current) flip();
        }}
      />
      <motion.div
        className="flip-tilt"
        style={reduced ? {} : { rotateX: x, rotateY: y }}
      >
        <motion.div
          className="flip-rotor"
          initial={false}
          animate={{ rotateY: !reduced && back ? 180 : 0 }}
          transition={springSheet}
        >
          {children}
        </motion.div>
      </motion.div>
      <motion.span
        aria-hidden
        className="swipe-edge again"
        style={{ opacity: left }}
      />
      <motion.span
        aria-hidden
        className="swipe-edge good"
        style={{ opacity: right }}
      />
    </motion.div>
  );
}
