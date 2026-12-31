import { AnimatePresence, useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";
import { springSheet, fade } from "@/lib/motion";
import type { ReactNode } from "react";

export default function Reveal({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false} mode="popLayout">
      {open && (
        <motion.div
          className="spring-reveal"
          initial={{ y: reduce ? 0 : -4, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            ...springSheet,
            opacity: fade,
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
