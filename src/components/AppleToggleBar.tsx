"use client";

import {
  animate,
  LayoutGroup,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "motion/react";
import * as m from "motion/react-m";
import {
  useId,
  useRef,
  type ReactNode,
  type PointerEvent,
  type Ref,
} from "react";
import { glassSpring } from "@/lib/motion";

export function GlassLens() {
  return (
    <m.span
      aria-hidden
      className="glass-lens"
      layoutId="selection"
      transition={glassSpring}
    >
      <span />
    </m.span>
  );
}

type Props = {
  children: ReactNode;
  className: string;
  label: string;
  dock?: boolean;
  tabs?: boolean;
  barRef?: Ref<HTMLDivElement>;
};

function items(el: HTMLElement) {
  return Array.from(
    el.querySelectorAll<HTMLElement>(
      ":scope > button:not(:disabled), :scope > a",
    ),
  );
}

export default function AppleToggleBar({
  children,
  className,
  label,
  dock,
  tabs,
  barRef,
}: Props) {
  const id = useId();
  const reduced = useReducedMotion();
  const pointer = useRef<{ id: number; start: number; drag: boolean } | null>(
    null,
  );
  const suppress = useRef(false);
  const track = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const sx = useSpring(x, glassSpring),
    sy = useSpring(y, glassSpring);
  const shift = useMotionValue(0),
    stretch = useSpring(1, glassSpring);
  const sheen = useMotionTemplate`radial-gradient(115px circle at ${sx}px ${sy}px,var(--glint),transparent)`;
  const travel = useMotionTemplate`${shift}px`;
  useMotionValueEvent(sx, "change", (value) => {
    const el = track.current;
    if (!el || reduced || !el.hasAttribute("data-lit")) return;
    for (const item of items(el)) {
      const distance = Math.abs(value - item.offsetLeft - item.offsetWidth / 2);
      item.style.setProperty(
        "--near",
        String(
          Math.max(0, 1 - distance / Math.max(84, item.offsetWidth * 1.65)) **
            2,
        ),
      );
    }
  });
  function reset(el: HTMLElement) {
    pointer.current = null;
    el.removeAttribute("data-lit");
    for (const item of items(el)) item.style.removeProperty("--near");
    if (shift.get()) animate(shift, 0, glassSpring);
    stretch.set(1);
  }
  function move(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    if (dock && matchMedia("(min-width:768px)").matches) return;
    const p = pointer.current;
    if (!e.isPrimary || (!p && e.pointerType !== "mouse")) return;
    const rect = el.getBoundingClientRect();
    const pos = e.clientX - rect.left - el.clientLeft + el.scrollLeft;
    if (!reduced) {
      track.current = el;
      el.setAttribute("data-lit", "");
      x.set(pos);
      y.set(e.clientY - rect.top);
    }
    if (!p || p.id !== e.pointerId) return;
    if (!p.drag && Math.abs(e.clientX - p.start) < 7) return;
    p.drag = true;
    const active = el.querySelector<HTMLElement>(
      "[aria-selected=true],[aria-pressed=true],[aria-current=page]",
    );
    if (!active || reduced) return;
    const left = Math.min(
      el.scrollWidth - active.offsetWidth,
      Math.max(0, pos - active.offsetWidth / 2),
    );
    shift.jump(left - active.offsetLeft);
    stretch.set(1.06);
  }
  const Tag = dock ? m.nav : m.div;
  return (
    <LayoutGroup id={id}>
      <Tag
        ref={barRef}
        layoutScroll
        className={className + " apple-bar"}
        aria-label={label}
        role={dock ? undefined : tabs ? "tablist" : "group"}
        style={
          {
            "--sheen": sheen,
            "--travel": travel,
            "--stretch": stretch,
          } as import("motion/react").MotionStyle
        }
        onPointerDown={(e) => {
          suppress.current = false;
          if (
            !e.isPrimary ||
            e.button !== 0 ||
            (dock && matchMedia("(min-width:768px)").matches)
          )
            return;
          const item = (e.target as Element).closest("button,a");
          if (!item || item.matches(":disabled")) return;
          pointer.current = { id: e.pointerId, start: e.clientX, drag: false };
          item.setPointerCapture(e.pointerId);
          move(e);
        }}
        onPointerMove={move}
        onPointerCancel={(e) => reset(e.currentTarget)}
        onLostPointerCapture={(e) => {
          if (pointer.current) reset(e.currentTarget);
        }}
        onPointerLeave={(e) => {
          if (!pointer.current) reset(e.currentTarget);
        }}
        onPointerUp={(e) => {
          if (pointer.current?.id !== e.pointerId) return;
          const drag = pointer.current.drag;
          reset(e.currentTarget);
          if (!drag) return;
          const targets = items(e.currentTarget);
          const distance = (item: HTMLElement) => {
            const b = item.getBoundingClientRect();
            return Math.abs(e.clientX - b.left - b.width / 2);
          };
          const selected = targets.sort((a, b) => distance(a) - distance(b))[0];
          suppress.current = true;
          selected?.click();
        }}
        onClickCapture={(e) => {
          if (suppress.current && e.detail) {
            e.preventDefault();
            e.stopPropagation();
            suppress.current = false;
          }
        }}
        onKeyDown={(e) => {
          if (
            !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) ||
            e.defaultPrevented
          )
            return;
          const list = items(e.currentTarget);
          if (!list.length) return;
          e.preventDefault();
          const i = list.indexOf(e.target as HTMLElement);
          const next =
            list[
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? list.length - 1
                  : (i + list.length + (e.key === "ArrowRight" ? 1 : -1)) %
                    list.length
            ];
          next.focus({ preventScroll: true });
          if (!dock) next.click();
        }}
      >
        {children}
      </Tag>
    </LayoutGroup>
  );
}
