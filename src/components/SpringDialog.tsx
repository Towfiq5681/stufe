import { useSwipe } from "@/lib/use-swipe";
import {
  useMotionValue,
  useDragControls,
  useIsPresent,
  useReducedMotion,
} from "motion/react";
import * as motion from "motion/react-m";
import {
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { gentleSpring, fade } from "@/lib/motion";

const mobile = "(max-width: 767px)";
function watchViewport(change: () => void) {
  const media = matchMedia(mobile);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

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
  const small = useSyncExternalStore(
    watchViewport,
    () => matchMedia(mobile).matches,
    () => false,
  );
  const sheet = drawer && small;
  const controls = useDragControls();
  const offset = useMotionValue(0);
  const { handlers } = useSwipe("y", (direction) => {
    if (direction > 0 && present) close();
  });
  // Release the native focus trap immediately. The exiting surface is inert
  // and can reverse in place if its trigger is pressed again.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (present) dialog.showModal();
    else dialog.close();
    return () => dialog.close();
  }, [present]);

  const rest = drawer
    ? { y: sheet ? window.innerHeight : 10, scale: sheet ? 1 : 0.98 }
    : { height: 0 };
  const shown = drawer ? { y: 0, scale: 1 } : { height: "auto" };
  return (
    <motion.dialog
      ref={ref}
      {...handlers}
      style={sheet ? { y: offset } : undefined}
      drag={sheet ? "y" : false}
      dragListener={false}
      dragControls={controls}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={reduce ? 0 : { top: 0.08, bottom: 0.45 }}
      onDrag={(event, info) => {
        handlers.onDrag(event, info);
        // Track the finger through the dismiss threshold, then resist overscroll.
        if (!reduce && info.offset.y > 0)
          offset.set(
            Math.min(110, info.offset.y) +
              Math.max(0, info.offset.y - 110) * 0.45,
          );
      }}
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
      {sheet && (
        <div
          aria-hidden
          className="voice-grip"
          onPointerDown={(event) => controls.start(event)}
        />
      )}
      {children}
    </motion.dialog>
  );
}
