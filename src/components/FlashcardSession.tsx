"use client";
import { useEffectEvent, useEffect, useState } from "react";
import VocabThemeFilter, { matchesTheme } from "./VocabThemeFilter";
import { CheckCircle2 } from "lucide-react";
import { caseHint } from "@/data/vocab/governance";
import Speaker, { useSpeechSupported } from "./Speaker";
import { canSpeak, speakGerman, spokenTerm } from "@/lib/speech";
import { vocabSeed } from "@/data/vocab-seed";
import { stages } from "@/lib/curriculum-plan";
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
const levels: LevelFilter[] = ["All", ...stages.map((s) => s.level)];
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
  const available = new Map(ahead.length ? cards.map((c) => [c.id, c] as const) : []);
  const nextAhead = ahead.find((id) => available.has(id));
  const card =
    due[0] ??
    (nextAhead ? available.get(nextAhead) : undefined) ??
    retryCards[0];

  const back = !!card && revealed === card.id;
  const schedule =
    card && (schedules[card.id] ?? createInitialSchedule(card.id, today));
  const intervals = schedule && previewIntervals(schedule, today);
  const reviewed = progress?.dailyReviewCounts[today] ?? 0;
  const mastered = cards.filter(
    (c) => schedules[c.id]?.intervalDays >= 21,
  ).length;
  function flip() {
    if (card) setRevealed(back ? "" : card.id);
  }
  function rate(rating: ReviewRating) {
    if (!back || !schedule || !progress) return;
    update({
      ...progress,
      schedules: {
        ...schedules,
        [card.id]: scheduleCard(schedule, rating, today),
      },
      dailyNewCounts: isNewCard(schedules[card.id])
        ? { ...progress.dailyNewCounts, [today]: studied + 1 }
        : progress.dailyNewCounts,
      dailyReviewCounts: {
        ...progress.dailyReviewCounts,
        [today]: reviewed + 1,
      },
    });
    setRevealed("");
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
      document.querySelector("dialog[open]") ||
      (e.target instanceof HTMLElement &&
        e.target.closest("input,textarea,select,[contenteditable]"))
    )
      return;
    if (card && e.key.toLowerCase() === "s" && canSpeak()) {
      e.preventDefault();
      if (!e.repeat) speakGerman(spokenTerm(card));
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
      <div className="review-tools">
        <div className="filters" role="group" aria-label="CEFR level">
          {levels.map((level) => (
            <button
              key={level}
              aria-pressed={filter === level}
              onClick={(e) => {
                setFilter(level);
                setAhead([]);
                setRevealed("");
                if (e.detail) e.currentTarget.blur();
              }}
            >
              {level}
            </button>
          ))}
        </div>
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
          <span>
            <b>{mastered}</b> mastered
          </span>
          <span>
            <b>{reviewed}</b> today
          </span>
        </div>
      </div>

      <section
        className="panel flash"
        key={advance.turn}
        data-advance={advance.direction}
        tabIndex={-1}
        aria-label="Current flashcard"
      >
        {card ? (
          <>
            <div className="flex justify-between items-center gap-2 text-sm">
              <div className="flex items-center gap-2">
                <b className="level">{card.level}</b>
                {names[card.partOfSpeech]}
                {!due.length && (ahead.length ? " · Ahead" : " · Retry")}
              </div>
              <label className="flex gap-2 items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={test}
                  onChange={(e) => {
                    setTest(e.target.checked);
                  }}
                />
                Test gender
              </label>
            </div>
            <div className="term" aria-live="polite">
              <h2 lang="de">
                {card.gender && (back || !test) && (
                  <span className="article" data-gender={card.gender}>
                    {card.gender}
                  </span>
                )}
                {card.german}
                <Speaker text={spokenTerm(card)} label="Play German term (S)" />
              </h2>
              <div className="fold answer" inert={!back}>
                <div>
                  {caseHint(card) && (
                    <span className="case-hint">{caseHint(card)}</span>
                  )}
                  {card.plural && (
                    <p className="text-secondary mt-2 text-sm">
                      Plural{" "}
                      <span lang="de" className="font-bold">
                        {card.plural === "—" ? "—" : "die " + card.plural}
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
                      <p className="text-secondary mt-1">{card.exampleEn}</p>
                    </div>
                  )}
                </div>
              </div>
              {!back && (
                <p className="text-secondary mt-4 text-sm">
                  {test && card.gender
                    ? "Recall the article and meaning."
                    : "Recall the meaning."}
                </p>
              )}
            </div>
            <div className="card-actions">
              {back && intervals ? (
                <div className="rating-row">
                  {ratings.map((title, i) => {
                    const rating = (i + 1) as ReviewRating;
                    return (
                      <button key={title} onClick={() => rate(rating)}>
                        <kbd>{rating}</kbd>
                        {title}
                        <small>{intervals[rating]}</small>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <button className="save reveal" onClick={flip}>
                  Show answer <kbd>Space</kbd>
                </button>
              )}
            </div>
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
              {reviewed === 1 ? "review" : "reviews"} today across all packs.
            </p>
            <div className="flex gap-4 flex-wrap items-center justify-center">
              {remaining > 0 && studied >= allowance && (
                <button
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
                </button>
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
      </section>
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
