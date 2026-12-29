"use client";
import { useLayoutEffect, useRef } from "react";

// Offset measurements ignore the temporary press transform on each button.
export function useSlidingIndicator(value: string | number) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const group = ref.current;
    if (!group) return;
    const buttons =
      group.querySelectorAll<HTMLButtonElement>(":scope > button");
    const selected = group.querySelector<HTMLButtonElement>(
      ':scope > button:is([aria-selected="true"],[aria-pressed="true"])',
    );
    if (!selected) return;

    function measure(travel: boolean) {
      if (!group || !selected) return;
      const width = selected.offsetWidth;
      if (!width) {
        delete group.dataset.indicator;
        return;
      }
      const height = selected.offsetHeight;
      const underline = group.getAttribute("role") === "tablist";
      const y = selected.offsetTop + (underline ? height - 3 : 0);
      const transform =
        "translate3d(" +
        selected.offsetLeft +
        "px," +
        y +
        "px,0) scaleX(" +
        width / 100 +
        ")";
      if (
        group.dataset.indicator &&
        group.style.getPropertyValue("--indicator-transform") === transform &&
        group.style.getPropertyValue("--indicator-height") === height + "px"
      )
        return;
      group.dataset.indicator =
        travel && group.dataset.indicator ? "slide" : "still";
      group.style.setProperty("--indicator-transform", transform);
      group.style.setProperty("--indicator-height", height + "px");
    }

    measure(true);
    const resize = () => measure(false);
    const observer = new ResizeObserver(resize);
    observer.observe(group);
    buttons.forEach((button) => observer.observe(button));
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [value]);
  return ref;
}
