"use client";
import TouchButton from "@/components/TouchButton";
import dynamic from "next/dynamic";
import { LayoutGroup } from "motion/react";
import * as motion from "motion/react-m";
import { snappySpring } from "@/lib/motion";
const MistakeNotebook = dynamic(() => import("@/components/MistakeNotebook"));
import { useSearchParams } from "next/navigation";
import { stages } from "@/lib/curriculum-plan";
import { vocabThemes } from "@/types/srs";
import { Suspense, useEffect, useRef, useState } from "react";
import { Plus, Upload } from "lucide-react";
import FlashcardSession from "@/components/FlashcardSession";
const DeckManager = dynamic(() => import("@/components/DeckManager"));
const CsvImporter = dynamic(() => import("@/components/CsvImporter"));
const CardEditor = dynamic(() => import("@/components/CardEditor"));
import { useProgress } from "@/lib/use-progress";
import type { VocabCard, LevelFilter, ThemeFilter } from "@/types/srs";

type Modal =
  { kind: "import" | "add" } | { kind: "edit" | "delete"; card: VocabCard };

export default function Review() {
  return (
    <Suspense fallback={<h1>Review</h1>}>
      <ReviewRoute />
    </Suspense>
  );
}
function ReviewRoute() {
  const params = useSearchParams();
  const level =
    stages.find((s) => s.level === params.get("level"))?.level ?? "All";
  const theme = vocabThemes.find((t) => t === params.get("theme")) ?? "All";
  return (
    <ReviewWorkspace
      key={params.toString()}
      initialLevel={level}
      initialTheme={theme}
    />
  );
}
function ReviewWorkspace({
  initialLevel,
  initialTheme,
}: {
  initialLevel: LevelFilter;
  initialTheme: ThemeFilter;
}) {
  const { state, update, unsaved } = useProgress();
  const [filter, setFilter] = useState<LevelFilter>(initialLevel);
  const [theme, setTheme] = useState<ThemeFilter>(initialTheme);
  const params = useSearchParams();
  const [tab, setTab] = useState(params.get("tab") === "mistakes" ? 2 : 0);
  const manager = tab === 1;
  const [modal, setModal] = useState<Modal | null>(null);
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
  }, [modal]);
  if (!state) return <p role="status">Loading review…</p>;
  const { progress } = state;
  const existing = progress.customCards;
  function close() {
    dialog.current?.close();
    setModal(null);
  }
  function add(cards: VocabCard[]) {
    update((current) => ({
      ...current,
      customCards: [...cards, ...current.customCards],
    }));
    setFilter("All");
    setTheme("All");
    setNotice(
      cards.length === 1 ? "1 card added." : cards.length + " cards added.",
    );
    close();
  }
  function remove(card: VocabCard) {
    const schedules = { ...progress.schedules };
    delete schedules[card.id];
    update({
      ...progress,
      customCards: existing.filter((c) => c.id !== card.id),
      schedules,
    });
    setNotice("Card and review schedule deleted.");
    close();
  }
  function open(next: Modal) {
    setNotice("");
    setModal(next);
  }
  return (
    <>
      <header className="review-header">
        <h1>Review</h1>
        <TouchButton className="reset" onClick={() => open({ kind: "import" })}>
          <Upload size={16} />
          Import CSV
        </TouchButton>
        <TouchButton className="reset" onClick={() => open({ kind: "add" })}>
          <Plus size={17} />
          Add card
        </TouchButton>
      </header>
      <LayoutGroup id="review">
        <div className="practice-tabs" role="tablist" aria-label="Vocabulary">
          {[
            "Study queue",
            "Deck manager",
            "Mistakes (" +
              progress.mistakes.filter((m) => !m.resolved).length +
              ")",
          ].map((title, i) => {
            const selected = tab === i;
            return (
              <button
                id={"review-tab-" + i}
                key={i}
                role="tab"
                aria-selected={selected}
                aria-controls={"review-pane-" + i}
                tabIndex={selected ? 0 : -1}
                onClick={(e) => {
                  setTab(i);
                  if (e.detail) e.currentTarget.blur();
                }}
                onKeyDown={(e) => {
                  if (
                    ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
                  ) {
                    e.preventDefault();
                    const next =
                      e.key === "Home"
                        ? 0
                        : e.key === "End"
                          ? 2
                          : (i + (e.key === "ArrowRight" ? 1 : 2)) % 3;
                    setTab(next);
                    document.getElementById("review-tab-" + next)?.focus();
                  }
                }}
              >
                {selected && (
                  <motion.span
                    aria-hidden
                    className="sliding-indicator"
                    layoutId="active"
                    transition={snappySpring}
                  />
                )}
                {title}
              </button>
            );
          })}
        </div>
      </LayoutGroup>
      {unsaved ? (
        <p role="alert">Changes could not be saved to browser storage.</p>
      ) : (
        notice && (
          <p className="text-sm text-accent mb-3" role="status">
            {notice}
          </p>
        )
      )}
      <div
        id="review-pane-0"
        role="tabpanel"
        aria-labelledby="review-tab-0"
        hidden={tab !== 0}
      >
        <FlashcardSession
          active={tab === 0 && !modal}
          theme={theme}
          setTheme={setTheme}
          filter={filter}
          setFilter={setFilter}
          open={() => open({ kind: "add" })}
        />
      </div>
      <div
        id="review-pane-1"
        role="tabpanel"
        aria-labelledby="review-tab-1"
        hidden={!manager}
      >
        {manager && (
          <DeckManager
            add={add}
            edit={(card) => open({ kind: "edit", card })}
            remove={(card) => open({ kind: "delete", card })}
          />
        )}
      </div>
      <div
        id="review-pane-2"
        role="tabpanel"
        aria-labelledby="review-tab-2"
        hidden={tab !== 2}
      >
        {tab === 2 && <MistakeNotebook entries={progress.mistakes} />}
      </div>
      {modal && (
        <dialog
          ref={dialog}
          aria-labelledby="editor-title"
          className={
            "panel m-auto add-card " +
            (modal.kind === "import" ? "csv-dialog" : "")
          }
          onCancel={close}
          onClose={() => {
            setModal(null);
            if (!manager)
              document
                .querySelector<HTMLElement>(".flash")
                ?.focus({ preventScroll: true });
          }}
        >
          {modal.kind === "import" ? (
            <CsvImporter existing={existing} save={add} close={close} />
          ) : modal.kind === "delete" ? (
            <>
              <h2 id="editor-title">Delete card?</h2>
              <p className="mt-4 wrap-anywhere">
                This removes <strong>{modal.card.german}</strong> and its review
                schedule.
              </p>
              <div className="flex gap-5 justify-end mt-6">
                <button onClick={close}>Cancel</button>
                <TouchButton
                  className="save delete-card"
                  onClick={() => remove(modal.card)}
                >
                  Delete card
                </TouchButton>
              </div>
            </>
          ) : (
            <CardEditor
              existing={existing}
              filter={manager ? "All" : filter}
              card={modal.kind === "edit" ? modal.card : undefined}
              close={close}
              save={(card) => {
                if (modal.kind === "edit") {
                  update({
                    ...progress,
                    customCards: existing.map((c) =>
                      c.id === card.id ? card : c,
                    ),
                  });
                  setNotice("Card updated.");
                  close();
                } else add([card]);
              }}
            />
          )}
        </dialog>
      )}
    </>
  );
}
