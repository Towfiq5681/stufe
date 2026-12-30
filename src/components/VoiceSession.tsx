"use client";
import { voiceMissions } from "@/data/voice-missions";
import { patterns } from "@/lib/mistakes";
import { useProgress } from "@/lib/use-progress";
import { useMemo } from "react";
import { createContext, useContext, useState, type ReactNode } from "react";
import {
  useLiveVoice,
  type Scenario,
  type ReplyLanguage,
} from "@/lib/use-live-voice";
import type { CEFRLevel } from "@/types/learning";

function useSessionState(signedIn: boolean) {
  const [level, setLevel] = useState<CEFRLevel>("A1");
  const [scenario, setScenario] = useState<Scenario>("conversation");
  const [language, changeLanguage] = useState<ReplyLanguage>(() => {
    try {
      return localStorage.getItem("stufe-tutor-language") === "en"
        ? "en"
        : "de";
    } catch {
      return "de";
    }
  });
  const [auto, changeAuto] = useState(() => {
    try {
      return localStorage.getItem("stufe-auto-speak") === "true";
    } catch {
      return false;
    }
  });
  function setLanguage(value: ReplyLanguage) {
    changeLanguage(value);
    try {
      localStorage.setItem("stufe-tutor-language", value);
    } catch {}
  }
  function setAuto(value: boolean) {
    changeAuto(value);
    try {
      localStorage.setItem("stufe-auto-speak", String(value));
    } catch {}
  }
  const [checked, setChecked] = useState<string[]>([]);
  const [missions, setMissions] = useState(false);
  const [selected, select] = useState("");
  const choices = voiceMissions.filter((m) => m.level === level);
  const mission = missions
    ? (choices.find((m) => m.id === selected) ?? choices[0])
    : undefined;
  const voice = useLiveVoice(signedIn);
  const { state } = useProgress();
  const items = state?.progress.mistakes;
  const spots = useMemo(
    () => (signedIn && items ? patterns(items) : []),
    [signedIn, items],
  );
  const [adaptive, setAdaptive] = useState(() => {
    try {
      return localStorage.getItem("stufe-adaptive") !== "off";
    } catch {
      return true;
    }
  });
  function toggle() {
    try {
      localStorage.setItem("stufe-adaptive", adaptive ? "off" : "on");
    } catch {
      /* Session only */
    }
    setAdaptive(!adaptive);
  }
  return {
    checked,
    setChecked,
    signedIn,
    missions,
    setMissions,
    mission,
    select,
    choices,
    completed: state?.progress.completedMissionIds ?? [],
    adaptive,
    toggle,
    spots,
    weakSpots: adaptive && spots.length ? spots : undefined,
    level,
    setLevel,
    scenario,
    setScenario,
    language,
    setLanguage,
    auto,
    setAuto,
    voice,
  };
}
const Session = createContext<ReturnType<typeof useSessionState> | null>(null);
export function VoiceSession({
  children,
  signedIn,
}: {
  children: ReactNode;
  signedIn: boolean;
}) {
  const value = useSessionState(signedIn);
  return <Session.Provider value={value}>{children}</Session.Provider>;
}
export function useVoiceSession() {
  const session = useContext(Session);
  if (!session) throw Error("VoiceSession is missing");
  return session;
}
export function ReplyLanguageToggle({ live = false }: { live?: boolean }) {
  const { language, setLanguage, voice, spots, adaptive, toggle } =
    useVoiceSession();
  const pending =
    live && voice.status !== "Idle" && voice.sessionLanguage !== language;
  return (
    <div className="reply-language">
      <div
        className="filters"
        role="group"
        aria-label="Assistant reply language"
      >
        <button
          aria-pressed={language === "de"}
          onClick={() => setLanguage("de")}
        >
          Deutsch only
        </button>
        <button
          aria-pressed={language === "en"}
          onClick={() => setLanguage("en")}
        >
          English
        </button>
      </div>
      <small role="status">
        {pending
          ? (language === "de" ? "German" : "English") +
            " replies start on your next call."
          : language === "de"
            ? "German replies, even if you ask in English."
            : "English explanations with short German examples."}
      </small>
      {spots.length > 0 && (
        <button
          className="focus-pill"
          type="button"
          aria-label="Adaptive focus"
          aria-pressed={adaptive}
          onClick={toggle}
        >
          {adaptive
            ? "Adapting to " +
              spots.length +
              " weak spot" +
              (spots.length === 1 ? "" : "s")
            : "Adaptive focus off"}{" "}
          <b>{adaptive ? "On" : "Off"}</b>
        </button>
      )}
      {live && voice.status !== "Idle" && spots.length > 0 && (
        <small>Focus changes apply on your next call.</small>
      )}
    </div>
  );
}
