"use client";
import { springSheet, fade } from "@/lib/motion";
import { div as MotionDiv } from "motion/react-m";
import { useReducedMotion } from "motion/react";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <MotionDiv
      className="route-frame"
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{ ...springSheet, opacity: fade }}
    >
      {children}
    </MotionDiv>
  );
}
