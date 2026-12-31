"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as m from "motion/react-m";
import { useMotionValue, useSpring, useTransform } from "motion/react";
import { springBouncy, trackingSpring, springPop } from "@/lib/motion";
import { isThinking, onThinkingChange } from "@/lib/owl-events";
import { useVoiceSession } from "./VoiceSession";

const sine = { duration: 3.2, repeat: Infinity, ease: "easeInOut" } as const;
const no = () => false;

export default function StufeOwl({
  launcher = false,
  mood,
}: {
  launcher?: boolean;
  mood?: "idle" | "listening" | "thinking" | "alert" | "celebrate";
}) {
  const { voice } = useVoiceSession();
  const { status, meters, grading, waiting } = voice;
  const busy = useSyncExternalStore(onThinkingChange, isThinking, no);
  const svg = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [interaction, interact] = useState<"idle" | "hover" | "press">("idle");
  const [joy, setJoy] = useState(false);
  const state =
    mood ??
    (joy
      ? "celebrate"
      : status === "Speaking"
        ? "speaking"
        : status === "Muted"
          ? "muted"
          : grading || busy || waiting || status === "Connecting"
            ? "thinking"
            : status === "Listening"
              ? "listening"
              : interaction);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const eyeX = useSpring(x, trackingSpring),
    eyeY = useSpring(y, trackingSpring);
  const level = useMotionValue(0);
  const mouth = useTransform(level, [0, 1], [1, 2.6]);
  const aura = useTransform(level, [0, 1], [0.93, 1.12]);

  useEffect(() => {
    const el = svg.current!;
    const target = el.closest("button") ?? el;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(sync);
    observer.observe(el);
    let timer: number;
    function sync() {
      setVisible(
        !document.hidden &&
          !reduce.matches &&
          !!el.getClientRects().length &&
          el.getBoundingClientRect().bottom > 0 &&
          el.getBoundingClientRect().top < innerHeight,
      );
    }
    function celebrate() {
      clearTimeout(timer);
      setJoy(true);
      timer = window.setTimeout(() => setJoy(false), 760);
    }
    function hover(e: Event) {
      interact((e as PointerEvent).pointerType === "mouse" ? "hover" : "idle");
    }
    function idle() {
      interact("idle");
    }
    function press() {
      interact("press");
    }
    sync();
    window.addEventListener("stufe-celebrate", celebrate);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    if (launcher) {
      target.addEventListener("pointerenter", hover);
      target.addEventListener("pointerleave", idle);
      target.addEventListener("pointerdown", press);
      target.addEventListener("pointerup", hover);
      target.addEventListener("pointercancel", idle);
    }
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("stufe-celebrate", celebrate);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      target.removeEventListener("pointerenter", hover);
      target.removeEventListener("pointerleave", idle);
      target.removeEventListener("pointerdown", press);
      target.removeEventListener("pointerup", hover);
      target.removeEventListener("pointercancel", idle);
    };
  }, [launcher]);

  const blink = useMotionValue(1);
  useEffect(() => {
    if (!visible) return;
    let timer: number;
    function schedule() {
      timer = window.setTimeout(
        () => {
          blink.set(0.07);
          timer = window.setTimeout(() => {
            blink.set(1);
            schedule();
          }, 120);
        },
        3500 + Math.random() * 2500,
      );
    }
    schedule();
    return () => {
      clearTimeout(timer);
      blink.set(1);
    };
  }, [visible, blink]);
  const lids = useSpring(blink, { stiffness: 1200, damping: 55 });

  useEffect(() => {
    if (!visible) {
      eyeX.jump(0);
      eyeY.jump(0);
      return;
    }
    x.set(state === "thinking" ? 1.45 : 0);
    y.set(state === "thinking" ? -1.5 : 0);
    if (
      !["idle", "hover"].includes(state) ||
      !matchMedia("(hover:hover)").matches
    )
      return;
    const el = svg.current!;
    function look(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const b = el.getBoundingClientRect(),
        dx = e.clientX - b.left - b.width / 2,
        dy = e.clientY - b.top - b.height / 2;
      const scale = 2.15 / Math.max(60, Math.hypot(dx, dy));
      x.set(dx * scale);
      y.set(dy * scale);
    }
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [visible, state, x, y, eyeX, eyeY]);

  useEffect(() => {
    if (!visible || state !== "speaking") return;
    const meter = meters.current?.Speaking;
    const samples = new Float32Array(meter?.fftSize ?? 0);
    let frame = 0;
    function tick(t: number) {
      meter?.getFloatTimeDomainData(samples);
      let power = 0;
      for (const v of samples) power += v * v;
      const rms = Math.sqrt(power / (samples.length || 1));
      level.set(
        Math.max(
          level.get() * 0.78,
          rms < 0.002
            ? 0.32 + 0.24 * Math.sin(t * 0.022)
            : Math.min(1, rms * 8),
        ),
      );
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      level.jump(0);
    };
  }, [visible, state, meters, level]);

  const listening = state === "listening",
    talking = state === "speaking",
    thinking = state === "thinking";
  const pulse = visible && listening,
    hop = visible && state === "celebrate";
  const hover = interaction === "hover",
    press = interaction === "press";
  const accent =
    state === "celebrate" || talking
      ? "#52B79C"
      : thinking || hover || press
        ? "#F16847"
        : listening
          ? "#8FC1FF"
          : "#D64527";
  return (
    <svg
      ref={svg}
      className="stufe-owl"
      aria-hidden="true"
      data-state={state}
      viewBox="0 0 64 64"
      fill="none"
    >
      <m.circle
        cx="32"
        cy="32"
        r="30"
        fill="#1B3B6F"
        stroke={accent}
        strokeWidth={state === "idle" ? 0 : 2}
        style={{ scale: talking && visible ? aura : 1 }}
      />
      <m.g
        initial={false}
        style={{ originX: "32px", originY: "34px" }}
        animate={{
          y: hop
            ? -6
            : visible && hover
              ? -2
              : visible && state === "idle"
                ? [0, -1, 0]
                : 0,
          rotate: !visible ? 0 : listening ? -6 : thinking ? [-3, 3, -3] : 0,
          scaleY:
            visible && press
              ? 0.96
              : visible && state === "idle"
                ? [1, 1.025, 1]
                : 1,
          scaleX: visible && press ? 0.96 : 1,
        }}
        transition={{
          ...springBouncy,
          ...(visible && state === "idle" ? { y: sine, scaleY: sine } : {}),
          ...(visible && thinking ? { rotate: sine } : {}),
          ...(hop
            ? { y: { ...springPop, repeat: 1, repeatType: "mirror" as const } }
            : {}),
        }}
      >
        {[1, -1].map((side) => (
          <g
            key={side}
            transform={side === 1 ? undefined : "translate(64 0) scale(-1 1)"}
          >
            <m.path
              d="M18 39Q4 39 8 53Q17 52 21 44"
              fill="#A6C6FB"
              initial={false}
              animate={{ rotate: hop ? [0, 56, 0, 56, 0] : 0 }}
              transition={hop ? { duration: 0.48 } : springBouncy}
            />
          </g>
        ))}
        <path d="M11 32C10 5 54 5 53 32" stroke="#F7F5F0" strokeWidth="3" />
        <path
          d="M14 24L12 15L24 20Q32 17 40 20L52 15L50 24C59 42 46 55 32 55S5 42 14 24"
          fill="#F7F5F0"
        />
        <m.g
          initial={false}
          animate={{ opacity: pulse ? [1, 0.6, 1] : 1 }}
          transition={pulse ? { ...sine, duration: 1.6 } : springBouncy}
          fill={accent}
        >
          <rect x="5" y="27" width="8" height="16" rx="4" />
          <rect x="51" y="27" width="8" height="16" rx="4" />
        </m.g>
        {[23.5, 40.5].map((cx) => (
          <g key={cx}>
            <circle
              cx={cx}
              cy="32"
              r="8.3"
              stroke="#1B3B6F"
              strokeWidth="1.6"
            />
            <m.path
              d={`M${cx - 5} 23q5 -3 10 0`}
              stroke="#1B3B6F"
              strokeWidth="2"
              strokeLinecap="round"
              initial={false}
              animate={{ y: visible && (hover || press) ? -2 : 0 }}
              transition={springBouncy}
            />
            <m.g
              style={{
                x: visible ? eyeX : 0,
                y: visible ? eyeY : 0,
                scaleY: visible ? lids : 1,
              }}
            >
              <circle
                cx={cx}
                cy="32"
                r={listening ? 4.45 : 3.8}
                fill="#142B50"
              />
              <circle cx={cx + 1} cy="30.5" r="1.25" fill="white" />
            </m.g>
          </g>
        ))}
        <m.path
          d="M28 40H36L32 45Z"
          fill="#D64527"
          style={{ scaleY: visible ? mouth : 1, originY: 0 }}
        />
        <path
          d="M54 40Q52 48 43 48"
          stroke="#D64527"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </m.g>
    </svg>
  );
}
