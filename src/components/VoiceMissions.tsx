import type { CEFRLevel } from "@/types/learning";
import StufeOwl from "./StufeOwl";
import TouchButton from "@/components/TouchButton";
import SpotlightCard from "./SpotlightCard";
import { Check, ArrowRight, X, CheckCircle2 } from "lucide-react";
import { findMission, type VoiceMission } from "@/data/voice-missions";
import { missionPassed } from "@/lib/call-report";
import { useVoiceSession } from "./VoiceSession";
import Speaker from "./Speaker";
import Disclosure from "./Disclosure";
import { SaveCorrections } from "./AiFeedback";

export function MissionPicker({ chooseLevel }: { chooseLevel: (level: CEFRLevel) => void }) {
  const { choices, select, mission, completed, level } = useVoiceSession();
  return (
    <>
      <label className="mission-level">
        <span>3 missions per level · A1–B2</span>
        <select aria-label="Mission level" value={level} onChange={(e) => chooseLevel(e.target.value as CEFRLevel)}>
          {["A1", "A2", "B1", "B2"].map(l => <option key={l}>{l}</option>)}
        </select>
      </label>
      <div className="mission-grid" role="group" aria-label="Choose a mission">
        {choices.map((m) => (
          <SpotlightCard as="button"
            key={m.id}
            aria-pressed={mission === m}
            onClick={() => select(m.id)}
          >
            <span lang="de">{m.title}</span>
            {completed.includes(m.id) && (
              <small>
                <CheckCircle2 size={14} /> Passed
              </small>
            )}
          </SpotlightCard>
        ))}
      </div>
    </>
  );
}
function Phrase({ phrase }: { phrase: string }) {
  return (
    <div className="mission-phrase">
      <span lang="de">{phrase}</span>
      <Speaker text={phrase} label={"Hear " + phrase} />
    </div>
  );
}
export function MissionBrief({ mission,avatar }: { mission: VoiceMission;avatar:boolean }) {
  const { checked, setChecked } = useVoiceSession();
  return (
    <div className="mission-brief">
      <h2 lang="de" className="owl-heading">{avatar&&<StufeOwl/>}{mission.title}</h2>
      <p>{mission.settingEn}</p>
      <h3>Mission objectives</h3>
      {mission.objectives.map((goal, i) => {
        const key = mission.id + "-" + i;
        return (
          <label key={goal}>
            <input
              type="checkbox"
              checked={checked.includes(key)}
              onChange={() =>
                setChecked((prev) =>
                  prev.includes(key)
                    ? prev.filter((x) => x !== key)
                    : [...prev, key],
                )
              }
            />
            {goal}
          </label>
        );
      })}
      <Disclosure title="Starter phrases">
        {mission.starterPhrases.map((phrase) => (
          <Phrase key={phrase} phrase={phrase} />
        ))}
      </Disclosure>
    </div>
  );
}

export function PostCallReport() {
  const {
    voice: {
      session,
      transcript,
      report,
      gradeCall,
      grading,
      gradeError,
      saved,
      setSaved,
    },
  } = useVoiceSession();
  if (
    !session ||
    transcript.filter((t) => t.speaker === "You" && t.text.trim()).length < 2
  )
    return null;
  const mission = findMission(session.missionId);
  const passed = report && missionPassed(report);
  return (
    <section className="call-report" aria-label="Last call">
      <small>
        Last call · {session.level} · {mission?.title ?? "Free talk"}
      </small>
      {!report ? (
        <>
          <TouchButton className="save" onClick={gradeCall} disabled={grading}>
            {grading ? "Reviewing call…" : "Get Post-Call Report"}
          </TouchButton>
          <small>
            Shares up to 40 transcript turns and 6,000 characters with Gemini.
            Starting another call replaces this transcript.
          </small>
          {gradeError && <p role="alert">{gradeError}</p>}
        </>
      ) : (
        <>
          <h2>Post-Call Scorecard</h2>
          <div className="mission-score" role="status">
            <strong className="num">{report.overallScore} / 100</strong>
            {mission && (
              <b data-met={!!passed}>
                {passed ? "Mission passed" : "Try again"}
              </b>
            )}
          </div>
          <small>
            AI estimate based on the transcript.
            {mission ? " Pass with 60 points and two objectives." : ""}
          </small>
          {mission && (
            <>
              <h3>Mission objectives</h3>
              {report.objectivesCompleted.map((o) => (
                <div className="mission-result" key={o.objective}>
                  <span data-met={o.met}>
                    {o.met ? (
                      <Check aria-label="Met" size={18} />
                    ) : (
                      <X aria-label="Missed" size={18} />
                    )}
                  </span>
                  <div>
                    <strong>{o.objective}</strong>
                    <p>{o.note}</p>
                  </div>
                </div>
              ))}
            </>
          )}
          <h3>Strengths</h3>
          <ul>
            {report.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
          {report.corrections.length > 0 && (
            <>
              <h3>Corrections</h3>
              {report.corrections.map((c, i) => (
                <div key={i}>
                  <div lang="de" className="mission-change">
                    <del>{c.original}</del>
                    <ArrowRight size={16} />
                    <strong>{c.corrected}</strong>
                  </div>
                  <p>{c.explanation}</p>
                </div>
              ))}
              <SaveCorrections
                alreadySaved={saved}
                onSave={() => setSaved(true)}
                level={session.level}
                items={report.corrections}
              />
            </>
          )}
          <h3>Native upgrades</h3>
          {report.nativeUpgrades.map((phrase) => (
            <Phrase key={phrase} phrase={phrase} />
          ))}
        </>
      )}
    </section>
  );
}
