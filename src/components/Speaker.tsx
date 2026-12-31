"use client";
import { Volume2 } from "lucide-react";
import { useSyncExternalStore } from "react";
import { canSpeak, speakReply } from "@/lib/speech";
const subscribe = () => () => {};
export function useSpeechSupported() {
  return useSyncExternalStore(subscribe, canSpeak, () => false);
}
export default function Speaker({
  text,
  label,
  language = "de",
}: {
  text: string;
  label: string;
  language?: "de" | "en";
}) {
  const supported = useSpeechSupported();
  if (!supported || !text) return null;
  return (
    <button
      type="button"
      className="speaker"
      aria-label={label}
      title={label}
      onClick={(e) => {
        speakReply(text, language);
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const ring = e.currentTarget.querySelector("span");
          ring?.getAnimations().forEach((a) => a.cancel());
          ring?.animate(
            [
              { opacity: 0.8, transform: "scale(.96)" },
              { opacity: 0, transform: "scale(1.18)" },
            ],
            { duration: 420, easing: "ease-out" },
          );
        }
        if (e.detail) e.currentTarget.blur();
      }}
    >
      <span aria-hidden className="speaker-pulse" />
      <Volume2 size={19} />
    </button>
  );
}
