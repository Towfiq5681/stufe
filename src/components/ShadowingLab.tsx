import TouchButton from "@/components/TouchButton";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Mic, Play, Square } from "lucide-react";
import { shadowing, type ShadowLine } from "@/data/shadowing";
import { useAudioRecorder } from "@/lib/use-audio-recorder";
import { localDate } from "@/lib/curriculum-plan";
import { useProgress } from "@/lib/use-progress";
import {
  ListeningLine,
  ReferenceBar,
  useReference,
  type LabProps,
} from "./ListeningLine";
import Reveal from "./Reveal";

export default function ShadowingLab({ initialLevel, active }: LabProps) {
  return (
    <ListeningLine initialLevel={initialLevel} items={shadowing}>
      {(item, next) => <Exercise active={active} item={item} next={next} />}
    </ListeningLine>
  );
}
const limit = 25_000;
function Exercise({
  item,
  next,
  active,
}: {
  item: ShadowLine;
  next: () => void;
  active: boolean;
}) {
  const { state, update } = useProgress();
  const voice = useReference(active, item.german);
  const rec = useAudioRecorder(active, limit, true);
  const [marked, setMarked] = useState(false);
  const [guide, setGuide] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const audio = useRef<HTMLAudioElement>(null);
  const count = state?.progress.shadowingCounts[item.id] ?? 0;
  const recording = rec.phase === "recording";
  const busy = rec.phase !== "idle";
  useEffect(() => {
    if (!active) return;
    const player = audio.current;
    const hide = () => {
      if (document.hidden) player?.pause();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      player?.pause();
      document.removeEventListener("visibilitychange", hide);
    };
  }, [active]);
  function reset() {
    audio.current?.pause();
    voice.stop();
    setError("");
    rec.reset();
  }
  function compare() {
    const player = audio.current;
    if (!player || !rec.clip) return;
    voice.stop();
    if (!player.paused) {
      player.pause();
      return;
    }
    player.currentTime = 0;
    setError("");
    player.play().catch((e) => {
      if (e.name !== "AbortError")
        setError("Playback failed. Try a new recording.");
    });
  }
  function mark() {
    if (marked || busy) return;
    const day = localDate();
    update((p) => ({
      ...p,
      dailyListeningCounts: {
        ...p.dailyListeningCounts,
        [day]: (p.dailyListeningCounts[day] ?? 0) + 1,
      },
      shadowingCounts: {
        ...p.shadowingCounts,
        [item.id]: (p.shadowingCounts[item.id] ?? 0) + 1,
      },
    }));
    setMarked(true);
  }
  return (
    <>
      <div>
        <small>
          {item.level} · {item.context}
        </small>
        <h2>Nachsprechen</h2>
      </div>
      <div className="shadow-line">
        <strong lang="de">{item.german}</strong>
        <p>{item.english}</p>
        <button
          className="guide-toggle"
          aria-expanded={guide}
          onClick={() => setGuide(!guide)}
        >
          {guide ? "Hide" : "Show"} stress guide
        </button>
        <Reveal open={guide}>
          <p lang="de">{item.stressGuide}</p>
          <small>CAPS mark stress, | a pause, and arrows the pitch.</small>
        </Reveal>
      </div>
      <ReferenceBar
        voice={voice}
        slow={0.8}
        disabled={busy}
        beforePlay={() => audio.current?.pause()}
      >
        <TouchButton
          className="reset"
          disabled={!rec.clip || busy}
          onClick={compare}
        >
          {playing ? <Square size={16} /> : <Play size={16} />}{" "}
          {playing ? "Stop" : "Your voice"}
        </TouchButton>
      </ReferenceBar>
      <audio
        ref={audio}
        src={rec.clip?.audioUrl}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <div className="record-line">
        <div className="line-row">
          <TouchButton
            className="reset"
            disabled={rec.phase === "encoding"}
            onClick={() => {
              if (recording) {
                rec.stop();
                return;
              }
              if (rec.phase === "opening") {
                reset();
                return;
              }
              audio.current?.pause();
              voice.stop();
              setError("");
              void rec.start();
            }}
          >
            {recording ? <Square size={15} /> : <Mic size={17} />}
            {recording
              ? "Stop recording"
              : rec.phase === "opening"
                ? "Cancel"
                : rec.phase === "encoding"
                  ? "Preparing…"
                  : rec.clip
                    ? "Re-record"
                    : "Record shadow"}
          </TouchButton>
          <span className="num" data-recording={recording}>
            00:{String(Math.floor(rec.elapsed / 1000)).padStart(2, "0")} / 00:25
          </span>
          {rec.clip && (
            <TouchButton className="reset" onClick={reset}>
              Reset
            </TouchButton>
          )}
        </div>
        <small>
          Recordings stay on this device and are discarded when you leave the
          exercise.
        </small>
        {(rec.error || error) && <p role="alert">{rec.error || error}</p>}
      </div>
      <div className="line-row">
        <TouchButton className="save" disabled={busy || marked} onClick={mark}>
          <Check size={16} />
          {marked ? "Shadowed" : "Mark shadowed"}
        </TouchButton>
        <TouchButton className="reset" onClick={next}>
          Next line <ArrowRight size={16} />
        </TouchButton>
      </div>
      <small role="status">
        Practiced <span className="num">{count}</span>{" "}
        {count === 1 ? "time" : "times"}
      </small>
    </>
  );
}
