import { AnimatePresence, useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";
import { gentleSpring, fade } from "@/lib/motion";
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
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          className="spring-reveal"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{
            height: reduce ? { duration: 0 } : gentleSpring,
            opacity: fade,
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
