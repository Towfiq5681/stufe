"use client";
import Disclosure from "./Disclosure";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { Mic, MicOff, Phone, PhoneOff } from "lucide-react";
import { ReplyLanguageToggle, useVoiceSession } from "./VoiceSession";
import { clockLabel } from "@/lib/daily-timers";

const scenarios = [
  [
    "conversation",
    "Conversation",
    "Talk about your day. Your coach will ask follow-up questions.",
  ],
  [
    "debate",
    "B2 Debate",
    "State your opinion and respond to a counterargument.",
  ],
  ["roleplay", "Roleplay", "Describe a situation and give your coach a role."],
  [
    "pronunciation",
    "Pronunciation",
    "Say a phrase, listen to the coach’s example, then repeat it.",
  ],
] as const;

export default function LiveVoiceAssistant({
  visible = true,
}: {
  visible?: boolean;
}) {
  const { level, setLevel, scenario, setScenario, language, signedIn, voice, weakSpots } =
    useVoiceSession();
  const {
    status,
    elapsed,
    transcript,
    connect,
    disconnect,
    mute,
    notice,
    sessionLanguage,
  } = voice;
  const feed = useRef<HTMLDivElement>(null);
  const statusDot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const dot = statusDot.current;
    if (!dot) return;
    const sync = () => { dot.dataset.hidden = String(document.hidden); };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [signedIn]);
  const idle = status === "Idle",
    connecting = status === "Connecting",
    muted = status === "Muted";
  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [transcript, visible]);
  if (!signedIn)
    return (
      <section className="panel ai-empty">
        <h2>Live voice</h2>
        <p>Practice speaking German with live feedback and a transcript.</p>
        <Link href="/login" className="save">
          Sign in to start a live voice session
        </Link>
      </section>
    );
  return (
    <div className="live-voice">
      <ReplyLanguageToggle live />
      <div className="voice-options">
        <div className="filters" role="group" aria-label="Live voice level">
          {(["A1", "A2", "B1", "B2"] as const).map((l) => (
            <button
              key={l}
              disabled={!idle}
              aria-pressed={level === l}
              onClick={() => {
                setLevel(l);
                if (scenario === "debate" && l !== "B2")
                  setScenario("conversation");
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="filters" role="group" aria-label="Live voice scenario">
          {scenarios.map(([id, label]) => (
            <button
              key={id}
              disabled={!idle}
              aria-pressed={scenario === id}
              onClick={() => {
                setScenario(id);
                if (id === "debate") setLevel("B2");
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <section className="panel">
        <h2>German voice coach</h2>
        <p>{scenarios.find(([id]) => id === scenario)?.[2]}</p>
        <div className="call-bar">
          <div className="call-status">
            <span role="status" data-status={status}>
              <span aria-hidden className="status-dot" ref={statusDot} />
              {status}
            </span>
            <span className="num" role="timer">
              {clockLabel(Math.floor(elapsed / 1000) * 1000)}
            </span>
          </div>
          <div className="call-buttons">
            {idle ? (
              <button
                className="save"
                onClick={() => void connect(level, scenario, language, weakSpots)}
              >
                <Phone size={17} />
                Start voice session
              </button>
            ) : (
              <>
                <button
                  className="ai-reset"
                  disabled={connecting}
                  onClick={mute}
                >
                  {muted ? <Mic size={16} /> : <MicOff size={16} />}
                  {muted ? "Unmute" : "Mute"}
                </button>
                <button className="save hangup" onClick={disconnect}>
                  <PhoneOff size={16} />
                  {connecting ? "Cancel" : "End call"}
                </button>
              </>
            )}
          </div>
        </div>
        {notice && <p role="status">{notice}</p>}
        <small>
          {idle
            ? "Microphone audio streams to Gemini during the call. Sessions of 30 seconds or more count as practice."
            : connecting
              ? "Allow microphone access to connect."
              : muted
                ? "Your microphone is muted."
                : "Speak when ready. You can interrupt the coach at any time."}
        </small>
        <Disclosure initial className="voice-transcript" title="Live transcript">
          <div
            className="ai-log"
            ref={feed}
            role="log"
            aria-label="Live transcript"
          >
            {!transcript.length && <p>Your conversation will appear here.</p>}
            {transcript.map((line, index) => (
              <article key={index}>
                <h3>{line.speaker}</h3>
                <p
                  lang={line.speaker === "Coach" ? sessionLanguage : undefined}
                >
                  {line.text}
                </p>
              </article>
            ))}
          </div>
        </Disclosure>
      </section>
    </div>
  );
}
