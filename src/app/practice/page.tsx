"use client";
import "./exams.css";
import "./gym.css";
import { LayoutGroup } from "motion/react";
import * as motion from "motion/react-m";
import { snappySpring } from "@/lib/motion";
import { useSearchParams } from "next/navigation";
import { stages } from "@/lib/curriculum-plan";
import { examModules, type ExamModule } from "@/types/learning";
import { Suspense, useRef, useLayoutEffect, useState } from "react";
import { useProgress } from "@/lib/use-progress";
import GrammarDrills from "@/components/GrammarDrills";
import dynamic from "next/dynamic";
import "./studio.css";
import OutputLab from "@/components/OutputLab";
import LiveVoiceAssistant from "@/components/LiveVoiceAssistant";
import AiTutor, { TutorSignIn } from "@/components/AiTutor";
const ReadingListeningLab = dynamic(
  () => import("@/components/ReadingListeningLab"),
);
const ExamSimulator = dynamic(() => import("@/components/ExamSimulator"));

const tabs = [
  "Grammar drills",
  "Output lab",
  "AI tutor",
  "Exams",
  "Read & Listen",
];
export default function Practice() {
  return (
    <Suspense fallback={<h1>Practice</h1>}>
      <PracticeRoute />
    </Suspense>
  );
}

function PracticeRoute() {
  const params = useSearchParams();
  const exam = examModules.find((name) => name === params.get("exam"));
  return <PracticeTabs key={params.toString()} exam={exam} />;
}

function PracticeTabs({ exam }: { exam?: ExamModule }) {
  const params = useSearchParams();
  const requested = params.get("tab");
  const level = stages.find((s) => s.level === params.get("level"))?.level;
  const mode = params.get("mode");
  const initialTab = exam
    ? 3
    : requested === "output"
      ? 1
      : requested === "tutor"
        ? 2
        : requested === "exams"
          ? 3
          : requested === "read-listen"
            ? 4
            : 0;
  const [live, setLive] = useState(true);
  // Mount heavy tools on first use, then retain their timers and answers.
  const [tab, select] = useState(initialTab);
  const [visited, setVisited] = useState([initialTab]);
  function setTab(next: number) {
    select(next);
    setVisited((tabs) => (tabs.includes(next) ? tabs : [...tabs, next]));
  }
  const tabList = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const bar = tabList.current;
    const selected = bar?.querySelector('[aria-selected="true"]');
    if (!bar || !selected) return;

    const updateEdges = () => {
      const remaining = bar.scrollWidth - bar.clientWidth - bar.scrollLeft;
      bar.toggleAttribute("data-more-left", bar.scrollLeft > 1);
      bar.toggleAttribute("data-more-right", remaining > 1);
    };
    const center = () => {
      if (
        bar.clientWidth < bar.scrollWidth &&
        matchMedia("(width < 640px)").matches
      ) {
        selected.scrollIntoView({
          inline: "center",
          block: "nearest",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }
      updateEdges();
    };
    // Observe layout changes independently of manual swipes.
    const observer = new ResizeObserver(center);
    observer.observe(bar);
    observer.observe(selected);
    bar.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      bar.removeEventListener("scroll", updateEdges);
    };
  }, [tab, tabList]);

  const { state, update, unsaved, userEmail } = useProgress();
  return (
    <>
      <h1>Practice</h1>
      <LayoutGroup id="practice">
        <motion.div
          layoutScroll
          ref={tabList}
          className="practice-tabs"
          role="tablist"
          aria-label="Practice modes"
        >
          {tabs.map((name, i) => (
            <button
              key={name}
              role="tab"
              id={"mode-" + i}
              aria-controls={"pane-" + i}
              aria-selected={i === tab}
              tabIndex={i === tab ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={(e) => {
                if (
                  ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? tabs.length - 1
                        : (i +
                            tabs.length +
                            (e.key === "ArrowRight" ? 1 : -1)) %
                          tabs.length;
                  setTab(next);
                  document
                    .getElementById("mode-" + next)
                    ?.focus({ preventScroll: true });
                }
              }}
            >
              {tab === i && (
                <motion.span
                  aria-hidden
                  className="sliding-indicator"
                  layoutId="active"
                  transition={snappySpring}
                />
              )}
              {name}
            </button>
          ))}
        </motion.div>
      </LayoutGroup>
      {unsaved && (
        <p role="alert">Storage unavailable. Changes will be lost on reload.</p>
      )}
      {!state ? (
        <p role="status">Loading practice…</p>
      ) : (
        <>
          <div
            role="tabpanel"
            id="pane-0"
            aria-labelledby="mode-0"
            hidden={tab !== 0}
          >
            <GrammarDrills
              initialMode={
                mode === "verbs" || mode === "sentence" ? mode : "cloze"
              }
              initialLevel={initialTab === 0 ? level : undefined}
              active={tab === 0}
            />
          </div>
          <div
            role="tabpanel"
            id="pane-1"
            aria-labelledby="mode-1"
            hidden={tab !== 1}
          >
            <OutputLab
              initialLevel={initialTab === 1 ? level : undefined}
              initialMode={mode === "speaking" ? "speaking" : "writing"}
              active={tab === 1}
            />
          </div>
          <div
            role="tabpanel"
            id="pane-2"
            aria-labelledby="mode-2"
            hidden={tab !== 2}
          >
            <div
              className="filters tutor-switch"
              role="group"
              aria-label="Tutor mode"
            >
              <button aria-pressed={live} onClick={() => setLive(true)}>
                Live voice
              </button>
              <button aria-pressed={!live} onClick={() => setLive(false)}>
                Text chat
              </button>
            </div>
            <div hidden={!live}>
              <LiveVoiceAssistant visible={tab === 2 && live} />
            </div>
            <div hidden={live}>
              {userEmail ? (
                <AiTutor active={tab === 2 && !live} key={userEmail} />
              ) : (
                <TutorSignIn />
              )}
            </div>
          </div>
          <div
            role="tabpanel"
            id="pane-3"
            aria-labelledby="mode-3"
            hidden={tab !== 3}
          >
            {visited.includes(3) && (
              <ExamSimulator
                key={userEmail ?? "guest"}
                active={tab === 3}
                initialModule={exam}
                initialLevel={initialTab === 3 ? level : undefined}
                today={state.today}
                attempts={state.progress.examAttempts}
                remove={(id) =>
                  update((p) => ({
                    ...p,
                    examAttempts: p.examAttempts.filter((a) => a.id !== id),
                  }))
                }
                log={(attempt) =>
                  update((p) => ({
                    ...p,
                    examAttempts: [...p.examAttempts, attempt],
                  }))
                }
              />
            )}
          </div>
          <div
            role="tabpanel"
            id="pane-4"
            aria-labelledby="mode-4"
            hidden={tab !== 4}
          >
            {visited.includes(4) && (
              <ReadingListeningLab
                initialMode={
                  mode === "dictation" || mode === "shadowing"
                    ? mode
                    : "passages"
                }
                initialLevel={initialTab === 4 ? level : undefined}
                passageId={params.get("passage")}
                active={tab === 4}
                key={userEmail ?? "guest"}
              />
            )}
          </div>
        </>
      )}
    </>
  );
}
