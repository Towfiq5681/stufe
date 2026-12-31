"use client";
import { useEffect } from "react";
import { useReducedMotion, useSpring, useTransform } from "motion/react";
import { span as MotionSpan } from "motion/react-m";
import { trackingSpring } from "@/lib/motion";

export default function AnimatedNumber({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const spring = useSpring(reduced ? value : 0, trackingSpring);
  const digits = useTransform(spring, (n) =>
    String(Math.max(0, Math.round(n))),
  );
  useEffect(() => {
    if (reduced) spring.jump(value);
    else spring.set(value);
  }, [value, reduced, spring]);
  return (
    <span
      className="num rolling-number"
      style={{ minWidth: String(value).length + "ch" }}
    >
      <span className="sr-only">{value}</span>
      <MotionSpan aria-hidden>{reduced ? String(value) : digits}</MotionSpan>
    </span>
  );
}
