import { useRef } from "react";
import type { PanInfo } from "motion/react";
import { springBouncy, springSheet } from "./motion";

type DragEvent = MouseEvent | TouchEvent | PointerEvent;

export function useSwipe(axis: "x" | "y", commit: (direction: number) => void) {
  const snap = axis === "x" ? springBouncy : springSheet;
  const sample = useRef({ time: 0, velocity: 0 });
  const dragged = useRef(false);
  return {
    dragged,
    handlers: {
      onPointerDownCapture() {
        dragged.current = false;
      },
      dragMomentum: false,
      dragTransition: {
        bounceStiffness: snap.stiffness,
        bounceDamping: snap.damping,
      },
      onDragStart(event: DragEvent) {
        dragged.current = true;
        sample.current = { time: event.timeStamp, velocity: 0 };
      },
      onDrag(event: DragEvent, info: PanInfo) {
        const dt = event.timeStamp - sample.current.time;
        if (dt > 0 && info.delta[axis]) {
          sample.current = {
            time: event.timeStamp,
            velocity: (1000 * info.delta[axis]) / dt,
          };
        }
      },
      onDragEnd(event: DragEvent, info: PanInfo) {
        if (event.type.includes("cancel")) return;
        const distance = info.offset[axis];
        if (
          Math.abs(distance) < 12 ||
          Math.abs(distance) < Math.abs(info.offset[axis === "x" ? "y" : "x"])
        )
          return;
        const speed =
          event.timeStamp - sample.current.time > 50
            ? 0
            : sample.current.velocity * Math.sign(distance);
        if (speed > 450 || (Math.abs(distance) > 110 && speed > -200))
          commit(Math.sign(distance));
      },
    },
  };
}
