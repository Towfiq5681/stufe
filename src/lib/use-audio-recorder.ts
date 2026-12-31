"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Clip = {
  audioUrl: string;
  audioBase64: string;
  mimeType: "audio/webm" | "audio/mp4" | "audio/wav";
};
const formats = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
export const recordingLimitMs = 180_000;
const unsupported =
  "Recording is unavailable here. Open this page in a recent Chrome or Safari browser over HTTPS.";
// Some MP4 encoders ignore audioBitsPerSecond. Keep local playback at the
// original quality, but fit the full turn into the API's 2.5M base64 limit.
const maxAudioBytes = 1_875_000;
async function compactSpeech(blob: Blob) {
  const rate = 9600;
  const decoder = new OfflineAudioContext(1, 1, rate);
  const audio = await decoder.decodeAudioData(await blob.arrayBuffer());
  if (audio.length + 44 > maxAudioBytes) throw Error("Recording too long");
  const wav = new Uint8Array(44 + audio.length);
  const view = new DataView(wav.buffer);
  const encoder = new TextEncoder();
  wav.set(encoder.encode("RIFF"), 0);
  view.setUint32(4, wav.length - 8, true);
  wav.set(encoder.encode("WAVEfmt "), 8);
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // unsigned 8-bit PCM, mono
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  wav.set(encoder.encode("data"), 36);
  view.setUint32(40, audio.length, true);
  const samples = audio.getChannelData(0);
  for (let i = 0; i < samples.length; i++)
    wav[44 + i] = Math.max(
      0,
      Math.min(255, Math.round(samples[i] * 128 + 128)),
    );
  return new Blob([wav], { type: "audio/wav" });
}
function release(stream: MediaStream) {
  stream.getTracks().forEach((track) => track.stop());
}

export function useAudioRecorder(
  active: boolean,
  limitMs = recordingLimitMs,
  localOnly = false,
) {
  const [phase, setPhase] = useState<
    "idle" | "opening" | "recording" | "encoding"
  >("idle");
  const [clip, setClip] = useState<Clip>();
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const generation = useRef(0);
  const opening = useRef(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const url = useRef("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const started = useRef(0);
  const stop = useCallback(() => {
    const device = recorder.current;
    if (!device) return;
    recorder.current = null;
    clearTimeout(timer.current);
    setElapsed(Math.min(limitMs, Date.now() - started.current));
    setPhase("encoding");
    try {
      if (device.state !== "inactive") device.stop();
    } finally {
      release(device.stream);
    }
  }, [limitMs]);
  function cancelOpening() {
    if (!opening.current) return;
    generation.current++;
    opening.current = false;
    setPhase("idle");
  }
  useEffect(() => {
    if (!active) return;
    const hide = () => {
      if (document.hidden) {
        cancelOpening();
        stop();
      }
    };
    const leave = () => { cancelOpening(); stop(); };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", leave);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", leave);
      cancelOpening();
      stop();
    };
  }, [active, stop]);
  useEffect(
    () => () => {
      generation.current++;
      clearTimeout(timer.current);
      if (url.current) URL.revokeObjectURL(url.current);
    },
    [],
  );
  function reset() {
    generation.current++;
    stop();
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = "";
    setClip(undefined);
    setElapsed(0);
    setPhase("idle");
    setError("");
  }
  async function start() {
    reset();
    const id = generation.current;
    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined" ||
      !MediaRecorder.isTypeSupported
    ) {
      setError(unsupported);
      return;
    }
    const format = formats.find((m) => MediaRecorder.isTypeSupported(m));
    if (!format) {
      setError(unsupported);
      return;
    }
    opening.current = true;
    setPhase("opening");
    let stream: MediaStream | undefined;
    try {
      window.speechSynthesis?.cancel();
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (id === generation.current) opening.current = false;
      if (id !== generation.current || document.hidden) {
        release(stream);
        if (id === generation.current) setPhase("idle");
        return;
      }
      const device = new MediaRecorder(stream, {
        mimeType: format,
        audioBitsPerSecond: 24000,
      });
      recorder.current = device;
      const chunks: Blob[] = [];
      function fail() {
        if (id !== generation.current) return;
        reset();
        setError(
          "Couldn’t save this recording. Check your microphone and try a shorter response.",
        );
      }
      device.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      device.onerror = fail;
      device.onstop = async () => {
        if (id !== generation.current) return;
        if (recorder.current === device) stop();
        const mimeType = (device.mimeType || format)
          .split(";")[0]
          .toLowerCase();
        if (mimeType !== "audio/mp4" && mimeType !== "audio/webm")
          return fail();
        const blob = new Blob(chunks, { type: mimeType });
        if (!blob.size) return fail();
        if (localOnly) {
          url.current = URL.createObjectURL(blob);
          setClip({ audioUrl: url.current, audioBase64: "", mimeType });
          setPhase("idle");
          return;
        }
        const upload =
          blob.size > maxAudioBytes
            ? await compactSpeech(blob).catch(() => null)
            : blob;
        if (!upload) return fail();
        if (id !== generation.current) return;
        const reader = new FileReader();
        reader.onerror = fail;
        reader.onload = () => {
          if (id !== generation.current) return;
          const audioBase64 = String(reader.result).split(",")[1];
          url.current = URL.createObjectURL(blob);
          setClip({
            audioUrl: url.current,
            audioBase64,
            mimeType: upload === blob ? mimeType : "audio/wav",
          });
          setPhase("idle");
        };
        reader.readAsDataURL(upload);
      };
      device.start();
      started.current = Date.now();
      setPhase("recording");
      function tick() {
        const ms = Date.now() - started.current;
        if (ms >= limitMs) {
          stop();
          return;
        }
        setElapsed(ms);
        timer.current = setTimeout(tick, 1000 - (ms % 1000));
      }
      tick();
    } catch (e) {
      if (stream) release(stream);
      if (id !== generation.current) return;
      opening.current = false;
      recorder.current = null;
      setPhase("idle");
      setError(
        e instanceof DOMException && e.name === "NotAllowedError"
          ? "Microphone access is blocked. Allow it in site settings and try again."
          : "Couldn’t open the microphone. Check your device and close any other recording app.",
      );
    }
  }
  return { phase, clip, elapsed, error, start, stop, reset };
}
