"use client";
import * as m from "motion/react-m";
import type { CEFRLevel } from "@/types/learning";
import ToolPanel from "./ToolPanel";
import { SlidersHorizontal } from "lucide-react";
import StufeOwl from "./StufeOwl";
import TouchButton from "@/components/TouchButton";
import "./voice-missions.css";
import Disclosure from "./Disclosure";
import { Switch } from "./SegmentedControl";
import { MissionPicker, MissionBrief, PostCallReport } from "./VoiceMissions";
import { useEffect, useRef } from "react";
import { StudyLink as Link } from "./OfflineSupport";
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
  drawer = false,
}: {
  visible?: boolean;
  drawer?: boolean;
}) {
  const {
    level,
    setLevel,
    scenario,
    setScenario,
    language,
    signedIn,
    voice,
    weakSpots,
    missions,
    setMissions,
    mission,
  } = useVoiceSession();
  const {
    meters,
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
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const meter =
      status === "Listening" || status === "Speaking"
        ? meters.current?.[status]
        : null;
    const samples = new Float32Array(meter?.fftSize ?? 0);
    let frame = 0,
      level = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      dot.style.removeProperty("--voice-level");
      dot.dataset.hidden = "true";
    };
    const tick = () => {
      if (!meter || document.hidden || motion.matches) return stop();
      meter.getFloatTimeDomainData(samples);
      let sum = 0;
      for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
      const rms = Math.sqrt(sum / samples.length);
      level = Math.max(level * 0.86, Math.min(1, rms * 6));
      dot.style.setProperty("--voice-level", level.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      stop();
      if (!visible || document.hidden || motion.matches) return;
      dot.dataset.hidden = "false";
      if (meter) tick();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [meters, visible, status, signedIn]);
  const idle = status === "Idle",
    connecting = status === "Connecting",
    muted = status === "Muted";
  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [transcript, visible]);
  function chooseLevel(next: CEFRLevel) {
    setLevel(next);
    if (scenario === "debate" && next !== "B2") setScenario("conversation");
  }
  return (
    <div className="live-voice">
      {/* Keep the lens in toolbar coordinates when the bottom sheet changes height. */}
      <m.div layoutRoot className="voice-toolbar">
        <Switch
          fixedPair={drawer}
          label="Voice practice"
          items={["Free talk", "Missions (12)"] as const}
          value={missions ? "Missions (12)" : "Free talk"}
          disabled={!idle}
          change={(v) => setMissions(v === "Missions (12)")}
        />
        <ToolPanel
          title="Voice options"
          label="Voice options"
          icon={<SlidersHorizontal size={16} />}
        >
          {signedIn && <ReplyLanguageToggle live />}
          <div className="voice-options">
            <div className="filters" role="group" aria-label="Live voice level">
              {(["A1", "A2", "B1", "B2"] as const).map((l) => (
                <button
                  key={l}
                  disabled={!idle}
                  aria-pressed={level === l}
                  onClick={() => chooseLevel(l)}
                >
                  {l}
                </button>
              ))}
            </div>
            {!missions && (
              <div
                className="filters"
                role="group"
                aria-label="Live voice scenario"
              >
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
            )}
          </div>
        </ToolPanel>
      </m.div>
      {mission && idle && <MissionPicker chooseLevel={chooseLevel} />}
      <section className="panel">
        {mission ? (
          <MissionBrief avatar={!drawer} key={mission.id} mission={mission} />
        ) : (
          <>
            <h2 className="owl-heading">
              {!drawer && <StufeOwl />}German voice coach
            </h2>
            <p>{scenarios.find(([id]) => id === scenario)?.[2]}</p>
          </>
        )}
        {!signedIn ? (
          <Link className="save mission-login" href="/login">
            Sign in to start a live voice session
          </Link>
        ) : (
          <>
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
                  <TouchButton
                    className="save"
                    disabled={voice.grading}
                    onClick={() =>
                      void connect(
                        level,
                        mission ? "roleplay" : scenario,
                        language,
                        weakSpots,
                        mission?.id,
                      )
                    }
                  >
                    <Phone size={17} />
                    Start voice session
                  </TouchButton>
                ) : (
                  <>
                    <TouchButton
                      className="ai-reset"
                      disabled={connecting}
                      onClick={mute}
                    >
                      {muted ? <Mic size={16} /> : <MicOff size={16} />}
                      {muted ? "Unmute" : "Mute"}
                    </TouchButton>
                    <TouchButton className="save hangup" onClick={disconnect}>
                      <PhoneOff size={16} />
                      {connecting ? "Cancel" : "End call"}
                    </TouchButton>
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
            {idle && <PostCallReport />}
            <Disclosure
              initial
              className="voice-transcript"
              title="Live transcript"
            >
              <div
                className="ai-log"
                ref={feed}
                role="log"
                aria-label="Live transcript"
              >
                {!transcript.length && (
                  <p>Your conversation will appear here.</p>
                )}
                {transcript.map((line, index) => (
                  <article key={index}>
                    <h3>{line.speaker}</h3>
                    <p
                      lang={
                        line.speaker === "Coach" ? sessionLanguage : undefined
                      }
                    >
                      {line.text}
                    </p>
                  </article>
                ))}
              </div>
            </Disclosure>
          </>
        )}
      </section>
    </div>
  );
}
