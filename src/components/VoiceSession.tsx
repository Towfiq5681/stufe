"use client";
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
  const [language, setLanguage] = useState<ReplyLanguage>("de");
  const voice = useLiveVoice(signedIn);
  return {
    signedIn,
    level,
    setLevel,
    scenario,
    setScenario,
    language,
    setLanguage,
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
  const { language, setLanguage, voice } = useVoiceSession();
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
    </div>
  );
}
