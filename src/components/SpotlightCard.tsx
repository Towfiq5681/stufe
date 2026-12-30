"use client";
import { useEffect, useRef, type ComponentProps } from "react";
import { StudyLink } from "./OfflineSupport";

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
        el.style.setProperty("--mx", x - rect.left + "px");
        el.style.setProperty("--my", y - rect.top + "px");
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
      <span aria-hidden className="spotlight-layer" ref={layer} />
    </>
  );
  const className = "spotlight " + (props.className ?? "");
  if (as === "button")
    return (
      <button {...(props as ComponentProps<"button">)} className={className}>
        {children}
      </button>
    );
  if (as === "link")
    return (
      <StudyLink
        {...(props as ComponentProps<typeof StudyLink>)}
        className={className}
      >
        {children}
      </StudyLink>
    );
  return (
    <section {...(props as ComponentProps<"section">)} className={className}>
      {children}
    </section>
  );
}
