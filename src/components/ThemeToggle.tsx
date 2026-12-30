"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import AppleToggleBar, { GlassLens } from "./AppleToggleBar";
import { Moon, Sun } from "lucide-react";
import { applyTheme, themeKey, type Theme } from "@/lib/theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const fallback = useRef<number>(undefined);
  const active = useRef<ViewTransition | null>(null);

  useEffect(() => {
    function refresh() {
      let saved;
      try {
        saved = localStorage.getItem(themeKey);
      } catch {}
      const current = saved === "dark" ? "dark" : "light";
      applyTheme(current);
      setTheme(current);
    }
    function changed() {
      setTheme(
        document.documentElement.dataset.theme === "dark" ? "dark" : "light",
      );
    }
    function storage(event: StorageEvent) {
      if (!event.key || event.key === themeKey) refresh();
    }
    refresh();
    window.addEventListener("stufe-theme-change", changed);
    window.addEventListener("storage", storage);
    return () => {
      window.removeEventListener("stufe-theme-change", changed);
      window.removeEventListener("storage", storage);
      clearTimeout(fallback.current);
      document.documentElement.classList.remove("theme-transitioning");
    };
  }, []);

  function toggle(next: Theme, event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (next === root.dataset.theme && !active.current) return;
    function commit() {
      applyTheme(next);
      window.dispatchEvent(new Event("stufe-theme-change"));
      try {
        localStorage.setItem(themeKey, next);
      } catch {}
    }

    active.current?.skipTransition();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return commit();
    if (!document.startViewTransition) {
      clearTimeout(fallback.current);
      root.classList.add("theme-transitioning");
      // Resolve the temporary transition rules before changing the palette.
      getComputedStyle(root).getPropertyValue("background-color");
      commit();
      fallback.current = window.setTimeout(
        () => root.classList.remove("theme-transitioning"),
        240,
      );
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    root.classList.add("theme-ripple");
    const transition = document.startViewTransition(commit);
    active.current = transition;
    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [0, radius].map((r) => `circle(${r}px at ${x}px ${y}px)`),
          },
          {
            duration: 420,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        /* A superseded transition still commits its theme. */
      });
    transition.finished.finally(() => {
      if (active.current === transition) {
        active.current = null;
        root.classList.remove("theme-ripple");
      }
    });
  }

  return (
    <AppleToggleBar className="theme-choice" label="Appearance">
      {(["light", "dark"] as const).map((t) => {
        const Icon = t === "light" ? Sun : Moon;
        return (
          <button
            key={t}
            type="button"
            aria-label={"Switch to " + t + " mode"}
            aria-pressed={theme === t}
            onClick={(event) => toggle(t, event)}
          >
            {theme === t && <GlassLens />}
            <span className="glass-content">
              <Icon size={17} aria-hidden />
            </span>
          </button>
        );
      })}
    </AppleToggleBar>
  );
}
