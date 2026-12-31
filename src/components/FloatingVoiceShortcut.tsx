"use client";
import { useState, useRef } from "react";
import { AnimatePresence } from "motion/react";
import SpringDialog from "./SpringDialog";
import { X } from "lucide-react";
import dynamic from "next/dynamic";
const LiveVoiceAssistant = dynamic(() => import("./LiveVoiceAssistant"), {
  loading: () => <p role="status">Opening voice controls…</p>,
});
import { useVoiceSession } from "./VoiceSession";

import StufeOwl from "./StufeOwl";
export default function FloatingVoiceShortcut() {
  const { voice } = useVoiceSession();
  const launcher = useRef<HTMLButtonElement>(null);

  const [open, setOpen] = useState(false);
  const active = voice.status !== "Idle";
  return (
    <>
      <button
        ref={launcher}
        hidden={open}
        className="voice-shortcut"
        aria-label="Open German AI Voice Assistant"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="voice-drawer"
        title={active ? "Return to voice session" : "German AI Voice Assistant"}
        onClick={() => {
          setOpen(true);
        }}
      >
        {!open && <StufeOwl launcher />}
        {active && (
          <span className="voice-dot" aria-label="Voice session active" />
        )}
      </button>
      <AnimatePresence
        onExitComplete={() => launcher.current?.focus({ preventScroll: true })}
      >
        {open && (
          <SpringDialog drawer close={() => setOpen(false)}>
            <div className="drawer-body">
              <header>
                <h2 id="voice-title" className="owl-heading">
                  <StufeOwl />
                  AI Voice Assistant
                </h2>
                <button
                  aria-label={
                    active
                      ? "Minimize voice assistant"
                      : "Close voice assistant"
                  }
                  onClick={() => setOpen(false)}
                >
                  <X size={20} />
                </button>
              </header>
              {active && (
                <small className="call-note">
                  Minimizing keeps your call connected.
                </small>
              )}
              <LiveVoiceAssistant drawer />
            </div>
          </SpringDialog>
        )}
      </AnimatePresence>
    </>
  );
}
