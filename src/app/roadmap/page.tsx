"use client";
import StudyAnalytics from "@/components/StudyAnalytics";
import { Switch } from "@/components/SegmentedControl";
import { vocabIds } from "@/data/vocab/ids";
import { Check } from "lucide-react";
import { useState } from "react";
import { ChevronDown, Flag, ArrowUpRight } from "lucide-react";
import { getCurrentDay, stages, stageDateRange } from "@/lib/curriculum-plan";
import { useProgress } from "@/lib/use-progress";
import type { CEFRLevel } from "@/types/learning";
const nicosWeg = {
  A1: "https://learngerman.dw.com/en/nicos-weg/c-36519789",
  A2: "https://learngerman.dw.com/en/nicos-weg/c-36519797",
  B1: "https://learngerman.dw.com/de/nicos-weg/c-36519718",
};
function Resources({ level }: { level: CEFRLevel }) {
  const links =
    level === "B2"
      ? [
          [
            "DW Top-Thema",
            "https://learngerman.dw.com/de/top-thema/s-55861562",
          ],
          [
            "DW Video-Thema",
            "https://learngerman.dw.com/de/video-thema/s-55861568",
          ],
          [
            "Tagesschau in Einfacher Sprache",
            "https://www.tagesschau.de/tagesschau_in_einfacher_sprache",
          ],
          [
            "Goethe-Institut B2 Übungsmaterialien",
            "https://www.goethe.de/de/spr/prf/ueb/pb2.html",
          ],
        ]
      : [
          ["DW Nicos Weg", nicosWeg[level]],
          ["Easy German", "https://www.easygerman.org/videos"],
        ];
  return (
    <details className="stage-resources">
      <summary>Free resources ({links.length})</summary>
      <ul>
        {links.map(([name, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {name}
              <ArrowUpRight size={14} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
const plan = {
  A1: {
    words: "700",
    title: "Everyday basics",
    grammar:
      "Present tense, verb position, articles, nominative and accusative, modal verbs, separable prefixes",
    checks: [
      "Introduce yourself and spell your name.",
      "Order a meal and ask for the price.",
      "Write a short message about your day.",
    ],
  },
  A2: {
    words: "1,400",
    title: "Daily routines",
    grammar:
      "Dative objects, two-way prepositions, Perfekt, comparatives, clauses with weil and dass",
    checks: [
      "Describe a trip in the past tense.",
      "Make and reschedule an appointment.",
      "Write an invitation with directions.",
    ],
  },
  B1: {
    words: "2,600",
    title: "Independent communication",
    grammar:
      "Relative clauses, adjective endings, passive voice, Konjunktiv II, infinitives with zu",
    checks: [
      "Plan an activity with a partner in German.",
      "Present an opinion and respond to a question.",
      "Complete a timed B1 mock exam and review each module.",
    ],
  },
  B2: {
    words: "4,800+",
    title: "Exam preparation",
    grammar:
      "Konjunktiv I, passive alternatives, nominalization, participial adjectives, paired connectors",
    checks: [
      "Summarize a recorded interview and compare viewpoints.",
      "Write a structured forum post and a formal message.",
      "Complete all four Goethe B2 practice modules under exam conditions.",
    ],
  },
};
export default function Roadmap() {
  const { state, update, unsaved } = useProgress();
  const [view,setView]=useState<"Roadmap" | "Analytics">("Roadmap");
  const [expanded, setExpanded] = useState<Partial<Record<CEFRLevel, boolean>>>(
    {},
  );
  if (!state) return <p role="status">Loading roadmap…</p>;
  const { progress, today } = state;
  const total = vocabIds.length + progress.customCards.length;
  const mastered = Object.values(progress.schedules).filter(s => s.intervalDays >= 21).length;
  const day = getCurrentDay(progress.startDate, today);
  return (
    <>
      <div className="roadmap-heading">
        <h1>{view === "Analytics" ? "Progress · Fortschritt" : "Roadmap"}</h1>
        <Switch label="Roadmap view" items={["Roadmap","Analytics"] as const} value={view} change={setView} />
      </div>
      {view === "Analytics" ? <StudyAnalytics progress={progress} today={today}/> : <>
      <p className="text-secondary mt-3 mb-6">
        {day ? (
          <span className="num">Day {day} of 300</span>
        ) : (
          <>
            Starts <span className="num">{progress.startDate}</span>
          </>
        )}{" "}
        · Word targets are cumulative and include vocabulary from built-in cards, custom cards and immersion.
        <span className="block mt-2 text-sm">
          Review deck · <span className="num">{mastered.toLocaleString("en-US")} / {total.toLocaleString("en-US")}</span> mastered
          {" "}({vocabIds.length.toLocaleString("en-US")} built-in cards + {progress.customCards.length} custom)
        </span>
      </p>
      {unsaved && (
        <p role="alert">Storage unavailable. Changes will be lost on reload.</p>
      )}
      {stages.map(({ level, start, end }) => {
        const { words, title, grammar, checks } = plan[level];
        const done = checks.filter(
          (_, i) => progress.gates[level + "-" + i],
        ).length;
        const status =
          day < start
            ? "Upcoming"
            : day > end || (day === end && done === checks.length)
              ? "Completed"
              : "Active";
        const open =
          expanded[level] ?? (status === "Active" || (!day && level === "A1"));
        const milestone =
          level === "B1" ? "B1 Gate" : level === "B2" ? "Goethe B2 Exam" : null;
        return (
          <section key={level} className="panel stage" data-status={status}>
            <h2>
              <button
                className="stage-toggle"
                aria-expanded={open}
                aria-controls={level}
                onClick={() => setExpanded({ ...expanded, [level]: !open })}
              >
                <span className="level">{level}</span>
                <span className="stage-title">{title}</span>
                <span className="status">{status}</span>
                <ChevronDown size={19} />
                <span className="stage-detail">
                  <span>
                    Days {start}–{end}
                  </span>
                  <span className="stage-dates">
                    {stageDateRange(progress.startDate, start, end)}
                  </span>
                  <span>{words} total words</span>
                  <span>
                    {done}/{checks.length} gates
                  </span>
                </span>
              </button>
            </h2>
            {milestone && (
              <div className="milestone">
                <Flag size={15} />
                <span className="num">Day {end}</span>
                {milestone}
              </div>
            )}
            <div hidden={!open} id={level} className="topics">
              <div>
                <h3>Grammar</h3>
                <p>{grammar}</p>
              </div>
              <fieldset>
                <legend>Stage gate checklist</legend>
                {checks.map((text, i) => {
                  const id = level + "-" + i;
                  return (
                    <label key={id}>
                      <input
                        className="sr-only"
                        type="checkbox"
                        checked={!!progress.gates[id]}
                        onChange={(e) =>
                          update({
                            ...progress,
                            gates: {
                              ...progress.gates,
                              [id]: e.target.checked,
                            },
                          })
                        }
                      />
                      <span className="box"><Check size={16} strokeWidth={3} /></span>
                      {text}
                    </label>
                  );
                })}
              </fieldset>
              <Resources level={level} />
            </div>
          </section>
        );
      })}
      </>}
    </>
  );
}
