"use client";
import { localDate } from "@/lib/curriculum-plan";
import { useSearchParams } from "next/navigation";
import { examModules, type ExamModule } from "@/types/learning";
import { Suspense, useState } from "react";
import { useProgress } from "@/lib/use-progress";
import GrammarDrill from "@/components/GrammarDrill";
import ReadingListeningLab from "@/components/ReadingListeningLab";
import "./studio.css";
import OutputLab from "@/components/OutputLab";
import LiveVoiceAssistant from "@/components/LiveVoiceAssistant";
import AiTutor, { TutorSignIn } from "@/components/AiTutor";
import ExamSimulator from "@/components/ExamSimulator";

const tabs = [
  "Grammar drills",
  "Output lab",
  "AI tutor",
  "Goethe B2 exam",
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
  return <PracticeTabs key={exam ?? params.get("topic")} exam={exam} />;
}

function PracticeTabs({ exam }: { exam?: ExamModule }) {
  const [live, setLive] = useState(true);
  const [tab, setTab] = useState(exam ? 3 : 0);
  const { state, update, unsaved, userEmail } = useProgress();
  return (
    <>
      <h1>Practice</h1>
      <div className="practice-tabs" role="tablist" aria-label="Practice modes">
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
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                const next =
                  e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? tabs.length - 1
                      : (i + tabs.length + (e.key === "ArrowRight" ? 1 : -1)) %
                        tabs.length;
                setTab(next);
                document.getElementById("mode-" + next)?.focus();
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>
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
            <GrammarDrill
              active={tab === 0}
              stats={state.progress.grammarStats}
              save={(grammarStats) => {
                const date = localDate();
                const counts = state.progress.dailyGrammarCounts;
                update({
                  ...state.progress,
                  grammarStats,
                  dailyGrammarCounts: {
                    ...counts,
                    [date]: (counts[date] ?? 0) + 1,
                  },
                });
              }}
            />
          </div>
          <div
            role="tabpanel"
            id="pane-1"
            aria-labelledby="mode-1"
            hidden={tab !== 1}
          >
            <OutputLab active={tab === 1} />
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
            <ExamSimulator
              initialModule={exam}
              today={state.today}
              attempts={state.progress.examAttempts}
              remove={(id) =>
                update({
                  ...state.progress,
                  examAttempts: state.progress.examAttempts.filter(
                    (attempt) => attempt.id !== id,
                  ),
                })
              }
              log={(attempt) =>
                update({
                  ...state.progress,
                  examAttempts: [...state.progress.examAttempts, attempt],
                })
              }
            />
          </div>
          <div
            role="tabpanel"
            id="pane-4"
            aria-labelledby="mode-4"
            hidden={tab !== 4}
          >
            <ReadingListeningLab
              active={tab === 4}
              key={userEmail ?? "guest"}
            />
          </div>
        </>
      )}
    </>
  );
}
