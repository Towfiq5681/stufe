import TouchButton from "@/components/TouchButton";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Play, RotateCcw } from "lucide-react";
import { LevelSelect, Switch } from "./SegmentedControl";
import { speakReply } from "@/lib/speech";
import type { LevelFilter } from "@/types/srs";
import type { CEFRLevel } from "@/types/learning";

export type LabProps = { initialLevel?: CEFRLevel; active: boolean };
export function ListeningLine<T extends { id: string; level: CEFRLevel }>({
  initialLevel,
  items,
  children,
}: {
  initialLevel?: CEFRLevel;
  items: T[];
  children: (item: T, next: () => void) => ReactNode;
}) {
  const [level, setLevel] = useState<LevelFilter>(initialLevel ?? "All");
  const [index, setIndex] = useState(0);
  const list = level === "All" ? items : items.filter((i) => i.level === level);
  const item = list[index];
  return (
    <section className="listening-line">
      <div className="line-row">
        <LevelSelect
          label="Exercise level"
          value={level}
          change={(l) => {
            if (level !== l) {
              setLevel(l);
              setIndex(0);
            }
          }}
        />
        <span className="num">
          {index + 1} / {list.length}
        </span>
      </div>
      <div className="panel line-card" key={item.id}>
        {children(item, () => setIndex((index + 1) % list.length))}
      </div>
    </section>
  );
}

export function useReference(active: boolean, text: string) {
  const [rate, setRate] = useState(1);
  const [played, setPlayed] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState("");
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const stop = useCallback(() => {
    if (utterance.current) {
      utterance.current = null;
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);
  useEffect(() => {
    if (!active) return;
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", hide);
    };
  }, [active, stop]);
  function play(speed = rate) {
    stop();
    setError("");
    const u = speakReply(text, "de", speed);
    if (!u) {
      setError("German speech playback is unavailable in this browser.");
      return;
    }
    setPlayed(true);
    utterance.current = u;
    u.onstart = () => {
      if (utterance.current === u) setSpeaking(true);
    };
    u.onend = u.onerror = (e: Event) => {
      if (utterance.current !== u) return;
      utterance.current = null;
      setSpeaking(false);
      if (
        e.type === "error" &&
        !("error" in e && ["canceled", "interrupted"].includes(String(e.error)))
      )
        setError("Check your German speech voice and try again.");
    };
  }
  function speed(n: number) {
    setRate(n);
    if (utterance.current) play(n);
  }
  return { play, stop, speed, rate, played, speaking, error };
}

export function ReferenceBar({
  voice,
  slow,
  beforePlay,
  disabled = false,
  children,
}: {
  voice: ReturnType<typeof useReference>;
  slow: number;
  beforePlay?: () => void;
  disabled?: boolean;
  children?: ReactNode;
}) {
  const Icon = voice.played ? RotateCcw : Play;
  return (
    <div className="reference">
      <div className="reference-actions">
        <TouchButton
          type="button"
          className="save"
          disabled={disabled}
          onClick={() => {
            beforePlay?.();
            voice.play();
          }}
        >
          <Icon size={16} />
          {children ? "Reference" : voice.played ? "Replay" : "Play"}
          <span
            aria-hidden
            className="equalizer"
            data-speaking={voice.speaking}
          >
            <i />
            <i />
            <i />
            <i />
          </span>
        </TouchButton>
        {children}
      </div>
      <Switch
        label="Reference speed"
        items={[slow, 1]}
        value={voice.rate}
        change={voice.speed}
        caption={(n) => (n === 1 ? "1.0× Normal" : n + "× Slow")}
      />
      {voice.error && <p role="alert">{voice.error}</p>}
    </div>
  );
}
