"use client";
import { useEffect, useRef, type ComponentProps } from "react";
import { StudyLink } from "./OfflineSupport";

import * as motion from "motion/react-m";
import { touchMotion } from "@/lib/motion";

const PressLink = motion.create(StudyLink);

type Props =
  | ({ as: "button" } & ComponentProps<"button">)
  | ({ as: "section" } & ComponentProps<"section">)
  | ({ as: "link" } & ComponentProps<typeof StudyLink>);

// Keep native button and link semantics and the original grid children.
export default function SpotlightCard({ as, ...props }: Props) {
  const layer = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = layer.current?.parentElement;
    if (!el) return;
    const media = matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0,
      x = 0,
      y = 0;
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      el?.removeAttribute("data-lit");
    }
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType === "touch") return reset();
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (layer.current)
          layer.current.style.transform =
            "translate3d(" + (x - rect.left) + "px," + (y - rect.top) + "px,0)";
        el.setAttribute("data-lit", "");
      });
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    el.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    return () => {
      reset();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
      el.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
    };
  }, []);
  const children = (
    <>
      {props.children}
      <span aria-hidden className="spotlight-layer">
        <span ref={layer} />
      </span>
    </>
  );
  const className = "spotlight " + (props.className ?? "");
  if (as === "button")
    return (
      <motion.button
        {...touchMotion}
        {...(props as ComponentProps<typeof motion.button>)}
        className={className}
      >
        {children}
      </motion.button>
    );
  if (as === "link")
    return (
      <PressLink
        {...touchMotion}
        {...(props as ComponentProps<typeof PressLink>)}
        className={className}
      >
        {children}
      </PressLink>
    );
  return (
    <motion.section
      {...touchMotion}
      tabIndex={-1}
      {...(props as ComponentProps<typeof motion.section>)}
      className={className}
    >
      {children}
    </motion.section>
  );
}
