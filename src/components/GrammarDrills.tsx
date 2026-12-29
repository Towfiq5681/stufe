"use client";
import { capture, type Attempt } from "@/lib/mistakes";
import { Switch } from "./SegmentedControl";
import type { DrillMode } from "@/data/lessons/pipeline";
import type { CEFRLevel } from "@/types/learning";
import { useState } from "react";
import { localDate } from "@/lib/curriculum-plan";
import { useProgress } from "@/lib/use-progress";
import GrammarDrill from "./GrammarDrill";
import SentenceBuilder from "./SentenceBuilder";
import VerbTrainer from "./VerbTrainer";

const modes = ["Cloze & MC", "Sentence builder", "Verb trainer"] as const;
export default function GrammarDrills({
  active,
  initialLevel,
  initialMode,
}: {
  active: boolean;
  initialLevel?: CEFRLevel;
  initialMode: DrillMode;
}) {
  const [mode, setMode] = useState<(typeof modes)[number]>(
    modes[initialMode === "sentence" ? 1 : initialMode === "verbs" ? 2 : 0],
  );
  const { state, update } = useProgress();
  if (!state) return null;
  function record(attempts: Attempt[]) {
    const right = attempts.every((a) => a.right);
    const day = localDate();
    update((p, stamp) => ({
      ...p,
      mistakes: capture(p.mistakes, attempts, stamp),
      grammarStats: {
        attempted: p.grammarStats.attempted + 1,
        correct: p.grammarStats.correct + Number(right),
      },
      dailyGrammarCounts: {
        ...p.dailyGrammarCounts,
        [day]: (p.dailyGrammarCounts[day] ?? 0) + 1,
      },
    }));
  }
  return (
    <div className="gym">
      <Switch
        label="Grammar mode"
        items={modes}
        value={mode}
        change={setMode}
      />
      <div hidden={mode !== modes[0]}>
        <GrammarDrill
          initialLevel={initialLevel}
          active={active && mode === modes[0]}
          stats={state.progress.grammarStats}
          save={record}
        />
      </div>
      <div hidden={mode !== modes[1]}>
        <SentenceBuilder initialLevel={initialLevel} save={record} />
      </div>
      <div hidden={mode !== modes[2]}>
        <VerbTrainer initialLevel={initialLevel} save={record} />
      </div>
    </div>
  );
}
