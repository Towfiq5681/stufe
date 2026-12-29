"use client";
import { useState } from "react";
import { localDate } from "@/lib/curriculum-plan";
import { useProgress } from "@/lib/use-progress";
import GrammarDrill from "./GrammarDrill";
import SentenceBuilder from "./SentenceBuilder";
import VerbTrainer from "./VerbTrainer";
import { Switch } from "./GymControls";

const modes = ["Cloze & MC", "Sentence builder", "Verb trainer"] as const;
export default function GrammarDrills({ active }: { active: boolean }) {
  const [mode, setMode] = useState<(typeof modes)[number]>(modes[0]);
  const { state, update } = useProgress();
  if (!state) return null;
  function record(right: boolean) {
    const day = localDate();
    update((p) => ({
      ...p,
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
          active={active && mode === modes[0]}
          stats={state.progress.grammarStats}
          save={record}
        />
      </div>
      <div hidden={mode !== modes[1]}>
        <SentenceBuilder save={record} />
      </div>
      <div hidden={mode !== modes[2]}>
        <VerbTrainer save={record} />
      </div>
    </div>
  );
}
