"use client";
import TouchButton from "@/components/TouchButton";
import { Levels } from "./SegmentedControl";
import { useState } from "react";
import VocabThemeFilter, { matchesTheme } from "./VocabThemeFilter";
import { exportAnki } from "@/lib/export-import";
import { Download, Search, Pencil, Trash2 } from "lucide-react";
import type { LevelFilter, ThemeFilter, VocabCard } from "@/types/srs";
import { isNewCard } from "@/lib/srs";
import { vocabSeed } from "@/data/vocab-seed";
import { spokenTerm } from "@/lib/speech";
import { useProgress } from "@/lib/use-progress";
import { caseHint } from "@/data/vocab/governance";
import TopicDeck from "./TopicDeck";
import Speaker from "./Speaker";

const searchIndex = new WeakMap<VocabCard, string>();
function searchable(card: VocabCard) {
  let value = searchIndex.get(card);
  if (value === undefined) {
    value = [spokenTerm(card), caseHint(card), card.english]
      .join(" ")
      .normalize("NFC")
      .toLowerCase();
    searchIndex.set(card, value);
  }
  return value;
}

const pageSize = 50;
export default function DeckManager({
  add,
  edit,
  remove,
}: {
  add: (cards: VocabCard[]) => void;
  edit: (c: VocabCard) => void;
  remove: (c: VocabCard) => void;
}) {
  const { state, userEmail } = useProgress();
  const [visible, setVisible] = useState(pageSize);
  const [theme, setTheme] = useState<ThemeFilter>("All");
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState<LevelFilter>("All");
  if (!state) return null;
  const { progress, today } = state;
  const query = search.trim().normalize("NFC").toLowerCase();
  const cards = [...progress.customCards, ...vocabSeed].filter(
    (c) =>
      (level === "All" || level === c.level) &&
      matchesTheme(c, theme) &&
      (!query || searchable(c).includes(query)),
  );
  return (
    <>
      <TopicDeck
        signedIn={!!userEmail}
        existing={progress.customCards}
        add={(cards) => {
          add(cards);
          setSearch("");
          setTheme("All");
          setLevel("All");
          setVisible(pageSize);
        }}
      />
      <div className="review-tools">
        <label className="deck-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search German or English"
            aria-label="Search German or English"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisible(pageSize);
            }}
          />
        </label>
        <Levels
          label="Deck level"
          value={level}
          change={(l) => {
            if (l !== level) {
              setLevel(l);
              setVisible(pageSize);
            }
          }}
        />
        <VocabThemeFilter
          value={theme}
          custom={!!progress.customCards.length}
          onChange={(value) => {
            setTheme(value);
            setVisible(pageSize);
          }}
        />
      </div>
      <section className="panel deck">
        <div className="deck-heading">
        <h2>
          Vocabulary{" "}
          <span aria-live="polite" className="num">
            {cards.length.toLocaleString("en-US")}
          </span>
        </h2>
        <TouchButton type="button" className="anki-download" disabled={!cards.length} onClick={()=>exportAnki(cards)}>
          <Download size={16} aria-hidden/>Export Anki (.tsv)
        </TouchButton>
        </div>
        {!cards.length && (
          <p className="text-secondary mt-4">
            No matching cards. Try another word, level or theme.
          </p>
        )}
        {cards.slice(0, visible).map((card) => {
          const schedule = progress.schedules[card.id];
          const due = !schedule || schedule.dueDate <= today;
          const mastered = schedule?.intervalDays >= 21;
          return (
            <article key={card.id} className="deck-row">
              <div className="deck-word">
                <Speaker
                  label={"Play " + spokenTerm(card)}
                  text={spokenTerm(card)}
                />
                <div>
                  <strong lang="de">
                    {card.gender && (
                      <span className="article" data-gender={card.gender}>
                        {card.gender}
                      </span>
                    )}
                    {card.german}
                    {caseHint(card) && (
                      <>
                        {" "}
                        <span className="case-hint">{caseHint(card)}</span>
                      </>
                    )}
                  </strong>
                  <p>{card.english}</p>
                  {card.theme && (
                    <small className="pack-name">{card.theme}</small>
                  )}
                </div>
              </div>
              <div className="deck-meta">
                <b className="level">{card.level}</b>
                <span>{card.partOfSpeech}</span>
              </div>
              <div className="deck-status">
                {isNewCard(schedule)
                  ? "New"
                  : due
                    ? "Due"
                    : !mastered
                      ? "Scheduled"
                      : null}
                {mastered && <span>{due ? " · " : ""}Mastered</span>}
                {schedule && !due && (
                  <time className="num">{schedule.dueDate}</time>
                )}
              </div>
              {card.isCustom ? (
                <div className="deck-actions">
                  <button
                    aria-label={"Edit " + card.german}
                    title="Edit"
                    onClick={() => edit(card)}
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    aria-label={"Delete " + card.german}
                    title="Delete"
                    onClick={() => remove(card)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ) : (
                <span className="seed-label">Seed</span>
              )}
            </article>
          );
        })}
        {cards.length > visible && (
          <TouchButton
            type="button"
            className="show-more"
            onClick={() => setVisible((n) => n + pageSize)}
          >
            Show{" "}
            <span className="num">
              {Math.min(pageSize, cards.length - visible)}
            </span>{" "}
            more (<span className="num">{cards.length - visible}</span>{" "}
            remaining)
          </TouchButton>
        )}
      </section>
    </>
  );
}
