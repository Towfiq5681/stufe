"use client";
import { useState, useRef } from "react";
import { dismiss } from "@/lib/dialog-motion";
import { X } from "lucide-react";
import LiveVoiceAssistant from "./LiveVoiceAssistant";
import { useVoiceSession } from "./VoiceSession";

function HeadphoneOwl() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="56"
      height="56"
      aria-hidden="true"
      fill="none"
    >
      <circle cx="32" cy="32" r="31" fill="#1B3B6F" />
      <path
        d="M13 34V27a19 19 0 0 1 38 0v7"
        stroke="#F7F5F0"
        strokeWidth="3.2"
      />
      <path
        d="M15 18q7 0 11 4a23 23 0 0 1 12 0q4-4 11-4l-2 10q4 5 2 13C48 50 40 55 32 55S16 50 15 41q-2-8 2-13z"
        fill="#F7F5F0"
      />
      <g stroke="#1B3B6F" strokeWidth="2.3">
        <circle cx="23.6" cy="33" r="8.3" />
        <circle cx="40.4" cy="33" r="8.3" />
      </g>
      {[24.5, 39.5].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="33" rx="3.6" ry="4.7" fill="#1B3B6F" />
          <circle cx={x + 1} cy="31.3" r="1.3" fill="white" />
        </g>
      ))}
      <path d="M28 39q4-3 8 0l-4 5z" fill="#D64527" />
      <path
        d="m24 46 2.5 2 2.5-2m6 0 2.5 2 2.5-2"
        stroke="#1B3B6F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#D64527" stroke="#1B3B6F" strokeWidth="1.5">
        <rect x="8" y="28" width="8" height="15" rx="4" />
        <rect x="48" y="28" width="8" height="15" rx="4" />
      </g>
      <path d="M52 42q-1 9-13 9" stroke="#1B3B6F" strokeWidth="2.3" />
      <rect x="34" y="49" width="8" height="4" rx="2" fill="#1B3B6F" />
    </svg>
  );
}

export default function FloatingVoiceShortcut() {
  const { voice } = useVoiceSession();
  const launcher = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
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
          dialog.current?.showModal();
        }}
      >
        <HeadphoneOwl />
        {active && (
          <span className="voice-dot" aria-label="Voice session active" />
        )}
      </button>
      <dialog
        ref={dialog}
        id="voice-drawer"
        onCancel={(e) => { e.preventDefault(); void dismiss(e.currentTarget); }}
        aria-labelledby="voice-title"
        onClose={() => {
          setOpen(false);
          requestAnimationFrame(() =>
            launcher.current?.focus({ preventScroll: true }),
          );
        }}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          if (e.target === e.currentTarget) void dismiss(dialog.current);
        }}
      >
        <div className="drawer-body">
          <header>
            <h2 id="voice-title">AI Voice Assistant</h2>
            <button
              aria-label={
                active ? "Minimize voice assistant" : "Close voice assistant"
              }
              onClick={() => void dismiss(dialog.current)}
            >
              <X size={20} />
            </button>
          </header>
          {active && (
            <small className="call-note">
              Minimizing keeps your call connected.
            </small>
          )}
          {open && <LiveVoiceAssistant />}
        </div>
      </dialog>
    </>
  );
}
