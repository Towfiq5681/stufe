"use client";
import { useEffect, useRef, useState } from "react";
import { celebrate } from "./owl-events";
import type { LiveReport } from "./ai-schema";
import { missionPassed, reportTurns } from "./call-report";
import type { CEFRLevel } from "@/types/learning";
import { supabase } from "./supabase";
import { currentKey } from "./storage";
import { useProgress } from "./use-progress";
import { localDate } from "./curriculum-plan";

export type ReplyLanguage = "de" | "en";
export type Scenario = "conversation" | "debate" | "roleplay" | "pronunciation";
type Line = { speaker: "You" | "Coach"; text: string };
type Status = "Idle" | "Connecting" | "Listening" | "Speaking" | "Muted";
type Call = { end: (message?: string) => void; mute: () => void };
type Packet = {
  setupComplete?: object;
  error?: object;
  serverContent?: {
    interrupted?: boolean;
    turnComplete?: boolean;
    inputTranscription?: { text?: string };
    outputTranscription?: { text?: string };
    modelTurn?: {
      parts?: { inlineData?: { data: string; mimeType: string } }[];
    };
  };
};
const socketUrl =
  "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=";
const unavailable =
  "Voice connection lost. Check your network and start a new session.";

// Average native-rate samples into 16 kHz PCM, carrying the fractional
// sample position across audio blocks (including 44.1 kHz devices).
function encoder(rate: number) {
  let phase = 0,
    sum = 0,
    count = 0;
  return (samples: Float32Array) => {
    const bytes = new Uint8Array(
      Math.ceil((samples.length * 16000) / rate) * 2,
    );
    const view = new DataView(bytes.buffer);
    let offset = 0;
    for (const sample of samples) {
      sum += sample;
      count++;
      phase += 16000;
      if (phase >= rate) {
        view.setInt16(
          offset,
          Math.max(-32768, Math.min(32767, Math.round((sum / count) * 32768))),
          true,
        );
        offset += 2;
        phase -= rate;
        sum = 0;
        count = 0;
      }
    }
    return btoa(String.fromCharCode(...bytes.subarray(0, offset)));
  };
}
async function microphone(
  context: AudioContext,
  send: (samples: Float32Array) => void,
) {
  if (context.audioWorklet) {
    try {
      await context.audioWorklet.addModule("/live-mic.js");
      const node = new AudioWorkletNode(context, "live-microphone", {
        channelCount: 1,
        channelCountMode: "explicit",
      });
      node.port.onmessage = (e) => send(e.data);
      return node;
    } catch {
      /* Use the legacy audio callback when worklets are unavailable. */
    }
  }
  const node = context.createScriptProcessor(2048, 1, 1);
  node.onaudioprocess = (e) => send(e.inputBuffer.getChannelData(0));
  return node;
}

export function useLiveVoice(active: boolean) {
  const { update } = useProgress();
  const call = useRef<Call | null>(null);
  const [sessionLanguage, setSessionLanguage] = useState<ReplyLanguage>("de");
  const meters = useRef<{
    Listening: AnalyserNode;
    Speaking: AnalyserNode;
  } | null>(null);
  const [status, setStatus] = useState<Status>("Idle");
  const [elapsed, setElapsed] = useState(0);
  const [transcript, setTranscript] = useState<Line[]>([]);
  const [session, setSession] = useState<{
    level: CEFRLevel;
    missionId?: string;
  }>();
  const [report, setReport] = useState<LiveReport>();
  const [waiting, setWaiting] = useState(false);
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState("");
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!active) return;
    const leave = () => call.current?.end();
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [active]);

  async function gradeCall() {
    if (!session || call.current || grading || report) return;
    const account = currentKey();
    const turns = reportTurns(transcript);
    if (turns.filter((t) => t.role === "user").length < 2) return;
    setGrading(true);
    setGradeError("");
    try {
      const { requestAi } = await import("@/components/AiFeedback");
      if (currentKey() !== account) return;
      const result = await requestAi({
        mode: "grade_live_call",
        ...session,
        transcript: turns,
      });
      if (currentKey() !== account) return;
      setReport(result);
      const id = session.missionId;
      if (id && missionPassed(result)) {
        celebrate();
        update((p) =>
          p.completedMissionIds.includes(id)
            ? p
            : { ...p, completedMissionIds: [...p.completedMissionIds, id] },
        );
      }
    } catch (e) {
      setGradeError(
        e instanceof Error
          ? e.message
          : "Could not grade this call. Try again.",
      );
    } finally {
      setGrading(false);
    }
  }
  async function connect(
    level: CEFRLevel,
    scenario: Scenario,
    replyLanguage: ReplyLanguage,
    weakSpots?: string[],
    missionId?: string,
  ) {
    if (call.current || !active || grading) return;
    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof AudioContext === "undefined" ||
      !supabase
    ) {
      setNotice(
        "Use a recent browser with microphone access over HTTPS and sign in again.",
      );
      return;
    }
    const account = currentKey();
    let context: AudioContext | undefined,
      stream: MediaStream | undefined,
      socket: WebSocket | undefined;
    let capture: AudioWorkletNode | ScriptProcessorNode | undefined,
      source: MediaStreamAudioSourceNode | undefined;
    let started = 0,
      lastActivity = 0,
      playAt = 0,
      muted = false,
      ended = false;
    let ticker: ReturnType<typeof setInterval> | undefined;
    const controller = new AbortController();
    const queued = new Set<AudioBufferSourceNode>();
    const timeout = setTimeout(
      () => end("Couldn’t connect. Check microphone access and try again."),
      30000,
    );
    function silence() {
      for (const sound of queued) {
        sound.onended = null;
        sound.stop();
        sound.disconnect();
      }
      queued.clear();
      playAt = 0;
    }
    function end(message = "") {
      if (ended) return;
      ended = true;
      call.current = null;
      clearTimeout(timeout);
      clearInterval(ticker);
      controller.abort();
      silence();
      if (capture) {
        if ("port" in capture) capture.port.close();
        else capture.onaudioprocess = null;
        capture.disconnect();
      }
      source?.disconnect();
      meters.current?.Listening.disconnect();
      meters.current?.Speaking.disconnect();
      meters.current = null;
      stream?.getTracks().forEach((t) => t.stop());
      if (socket) {
        socket.onclose =
          socket.onerror =
          socket.onmessage =
          socket.onopen =
            null;
        socket.close();
      }
      if (context && context.state !== "closed") void context.close().catch(() => {});
      const duration = started ? Date.now() - started : 0;
      setElapsed(duration);
      clearTimeout(replyTimer);
      setWaiting(false);
      setStatus("Idle");
      setNotice(message);
      if (duration >= 30000 && account === currentKey()) {
        const today = localDate();
        update((current) => ({
          ...current,
          dailyOutputCounts: {
            ...current.dailyOutputCounts,
            [today]: (current.dailyOutputCounts[today] ?? 0) + 1,
          },
        }));
      }
    }
    let replyTimer: number | undefined;
    function refresh() {
      if (!ended && started)
        setStatus(muted ? "Muted" : queued.size ? "Speaking" : "Listening");
    }
    function mute() {
      if (!started || ended) return;
      muted = !muted;
      stream?.getAudioTracks().forEach((t) => {
        t.enabled = !muted;
      });
      if (muted && socket?.readyState === WebSocket.OPEN)
        socket.send(
          JSON.stringify({ realtimeInput: { audioStreamEnd: true } }),
        );
      refresh();
    }
    function play(data: string) {
      if (!context) return;
      const binary = atob(data);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const pcm = new DataView(bytes.buffer);
      const buffer = context.createBuffer(1, bytes.length / 2, 24000);
      const channel = buffer.getChannelData(0);
      for (let i = 0; i < channel.length; i++)
        channel[i] = pcm.getInt16(i * 2, true) / 32768;
      const sound = context.createBufferSource();
      sound.buffer = buffer;
      sound.connect(context.destination);
      if (meters.current) sound.connect(meters.current.Speaking);
      queued.add(sound);
      sound.onended = () => {
        queued.delete(sound);
        sound.disconnect();
        refresh();
      };
      playAt = Math.max(
        playAt,
        context.currentTime + (queued.size === 1 ? 0.045 : 0),
      );
      sound.start(playAt);
      playAt += buffer.duration;
      refresh();
    }
    let newLine = true;
    function append(speaker: Line["speaker"], text?: string) {
      if (!text) return;
      const separate = newLine;
      newLine = false;
      setTranscript((lines) => {
        const last = lines.at(-1);
        if (!separate && last?.speaker === speaker)
          return [...lines.slice(0, -1), { speaker, text: last.text + text }];
        return [...lines, { speaker, text }];
      });
    }
    function receive(packet: Packet) {
      if (ended) return;
      if (packet.error) {
        end(unavailable);
        return;
      }
      if (packet.setupComplete && !started) {
        clearTimeout(timeout);
        started = lastActivity = Date.now();
        setSession({ level, missionId });
        setReport(undefined);
        setGradeError("");
        setSaved(false);
        setTranscript([]);
        if (missionId)
          socket?.send(
            JSON.stringify({
              realtimeInput: {
                text: "Start the assigned roleplay now with the opening line in the selected reply language.",
              },
            }),
          );
        refresh();
        ticker = setInterval(() => {
          const now = Date.now();
          setElapsed(now - started);
          if (now - lastActivity >= 120000)
            end(
              "Voice session ended after two minutes of inactivity. Start again when ready.",
            );
        }, 500);
      }
      const content = packet.serverContent;
      if (!content) return;
      if (content.interrupted) {
        silence();
        refresh();
        newLine = true;
      }
      if (
        content.inputTranscription?.text ||
        content.outputTranscription?.text ||
        content.modelTurn
      )
        lastActivity = Date.now();
      if (
        content.modelTurn ||
        content.turnComplete ||
        content.interrupted ||
        content.outputTranscription?.text
      ) {
        clearTimeout(replyTimer);
        setWaiting(false);
      } else if (content.inputTranscription?.text) {
        clearTimeout(replyTimer);
        replyTimer = window.setTimeout(() => setWaiting(true), 420);
      }
      append("You", content.inputTranscription?.text);
      append("Coach", content.outputTranscription?.text);
      if (!content.interrupted)
        for (const part of content.modelTurn?.parts ?? []) {
          const audio = part.inlineData;
          if (audio?.mimeType.startsWith("audio/pcm") && audio.data)
            play(audio.data);
        }
      if (content.turnComplete) newLine = true;
    }
    call.current = { end, mute };
    setNotice("");
    setSessionLanguage(replyLanguage);
    setStatus("Connecting");
    setElapsed(0);
    try {
      window.speechSynthesis?.cancel();
      const audio = new AudioContext();
      context = audio;
      await audio.resume();
      if (ended) return;
      const mic = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      if (ended) {
        mic.getTracks().forEach((t) => t.stop());
        return;
      }
      stream = mic;
      mic
        .getTracks()
        .forEach(
          (t) =>
            (t.onended = () =>
              end("Microphone disconnected. Reconnect it and try again.")),
        );
      const encode = encoder(audio.sampleRate);
      capture = await microphone(audio, (samples) => {
        if (ended || !started || muted || socket?.readyState !== WebSocket.OPEN)
          return;
        if (socket.bufferedAmount > 256000) {
          end(
            "Your connection is too slow for live audio. Try again on a stronger network.",
          );
          return;
        }
        socket.send(
          JSON.stringify({
            realtimeInput: {
              audio: {
                mimeType: "audio/pcm;rate=16000",
                data: encode(samples),
              },
            },
          }),
        );
      });
      if (ended) {
        if ("port" in capture) capture.port.close();
        capture.disconnect();
        return;
      }
      source = audio.createMediaStreamSource(mic);
      // Parallel analysis taps never route microphone samples to the speakers.
      const Listening = audio.createAnalyser(),
        Speaking = audio.createAnalyser();
      Listening.fftSize = Speaking.fftSize = 512;
      meters.current = { Listening, Speaking };
      source.connect(Listening);
      source.connect(capture);
      capture.connect(audio.destination);
      const { data } = await supabase.auth.getSession();
      if (ended) return;
      if (!data.session) {
        end("Sign in again to use live voice.");
        return;
      }
      const response = await fetch("/api/ai/live-token", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + data.session.access_token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          level,
          scenario,
          replyLanguage,
          weakSpots,
          missionId,
        }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (ended) return;
      if (!response.ok || !result.token) {
        end(result.error || unavailable);
        return;
      }
      const ws = new WebSocket(socketUrl + encodeURIComponent(result.token));
      socket = ws;
      ws.binaryType = "arraybuffer";
      ws.onopen = () =>
        ws.send(JSON.stringify({ setup: { model: "models/" + result.model } }));
      ws.onmessage = (e) => {
        try {
          receive(
            JSON.parse(
              typeof e.data === "string"
                ? e.data
                : new TextDecoder().decode(e.data),
            ),
          );
        } catch {
          end("Couldn’t play live audio. Please reconnect.");
        }
      };
      ws.onerror = () => end(unavailable);
      ws.onclose = (e) =>
        end(e.code === 1000 ? "Voice session finished." : unavailable);
    } catch (e) {
      end(
        e instanceof DOMException && e.name === "NotAllowedError"
          ? "Allow microphone access in site settings, then start again."
          : stream
            ? unavailable
            : "Couldn’t open your microphone. Check your device and try again.",
      );
    }
  }
  return {
    sessionLanguage,
    session,
    report,
    waiting,
    grading,
    gradeCall,
    gradeError,
    saved,
    setSaved,
    connect,
    disconnect: () => call.current?.end(),
    mute: () => call.current?.mute(),
    meters,
    status,
    elapsed,
    transcript,
    notice,
  };
}
