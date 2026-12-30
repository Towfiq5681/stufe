import TouchButton from "@/components/TouchButton";
import { Mic, Square, RotateCcw } from "lucide-react";
import {
  recordingLimitMs,
  type useAudioRecorder,
} from "@/lib/use-audio-recorder";
import { clockLabel } from "@/lib/daily-timers";

export default function RecorderControls({
  rec,
  busy,
  compact = false,
}: {
  rec: ReturnType<typeof useAudioRecorder>;
  busy: boolean;
  compact?: boolean;
}) {
  const { phase, clip, elapsed, error, start, stop } = rec;
  const recording = phase === "recording";
  return (
    <div className="rec-controls">
      <div className="rec-line">
        <TouchButton
          type="button"
          className="ai-reset"
          disabled={busy || phase === "opening" || phase === "encoding"}
          onClick={recording ? stop : start}
        >
          {recording ? (
            <Square size={15} />
          ) : clip ? (
            <RotateCcw size={15} />
          ) : (
            <Mic size={16} />
          )}
          {recording
            ? "Stop"
            : phase === "opening"
              ? "Allow mic…"
              : phase === "encoding"
                ? "Preparing…"
                : clip
                  ? "Re-record"
                  : compact
                    ? "Mic"
                    : "Record"}
        </TouchButton>
        {(!compact || recording || clip) && (
          <span className="num" role="timer" data-recording={recording}>
            {clockLabel(Math.floor(elapsed / 1000) * 1000)} /{" "}
            {clockLabel(recordingLimitMs)} max
          </span>
        )}
        {clip && (
          <TouchButton
            className="discard"
            type="button"
            disabled={busy}
            onClick={rec.reset}
          >
            Discard
          </TouchButton>
        )}
      </div>
      {clip && (
        <audio
          controls
          preload="metadata"
          aria-label="Your recording"
          src={clip.audioUrl}
        />
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
