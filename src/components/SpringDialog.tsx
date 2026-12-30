import { useIsPresent, useReducedMotion } from "motion/react";
import * as motion from "motion/react-m";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gentleSpring, fade } from "@/lib/motion";

export default function SpringDialog({
  drawer = false,
  close,
  children,
}: {
  drawer?: boolean;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const present = useIsPresent();
  const reduce = useReducedMotion();
  const sheet =
    drawer &&
    typeof window !== "undefined" &&
    matchMedia("(max-width: 767px)").matches;
  // Release the native focus trap immediately. The exiting surface is inert
  // and can reverse in place if its trigger is pressed again.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (present) dialog.showModal();
    else dialog.close();
    return () => dialog.close();
  }, [present]);

  const rest = drawer
    ? { y: sheet ? "100%" : 10, scale: sheet ? 1 : 0.98 }
    : { height: 0 };
  const shown = drawer ? { y: sheet ? "0%" : 0, scale: 1 } : { height: "auto" };
  return (
    <motion.dialog
      ref={ref}
      id={drawer ? "voice-drawer" : undefined}
      className={drawer ? undefined : "panel m-auto study-settings"}
      aria-labelledby={drawer ? "voice-title" : "settings-title"}
      inert={!present}
      initial={{ opacity: 0, ...(reduce ? {} : rest) }}
      animate={{ opacity: 1, ...(reduce ? {} : shown) }}
      exit={{ opacity: 0, ...(reduce ? {} : rest) }}
      transition={{ ...gentleSpring, opacity: fade }}
      onKeyDown={(e) => e.stopPropagation()}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (drawer && e.target === e.currentTarget) close();
      }}
    >
      {children}
    </motion.dialog>
  );
}
