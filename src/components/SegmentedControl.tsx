import { LayoutGroup } from "motion/react";
import * as motion from "motion/react-m";
import { snappySpring } from "@/lib/motion";
import { useId } from "react";
import type { LevelFilter } from "@/types/srs";
export function Switch<T extends string | number>({
  label,
  items,
  disabled = false,
  caption,
  value,
  change,
}: {
  label: string;
  disabled?: boolean;
  caption?: (item: T) => string;
  items: readonly T[];
  value: T;
  change: (v: T) => void;
}) {
  const id = useId();
  return (
    <LayoutGroup id={id}>
      <div className="segments" role="group" aria-label={label}>
        {items.map((item) => (
          <button
            type="button"
            key={item}
            disabled={disabled}
            aria-pressed={value === item}
            onClick={() => change(item)}
          >
            {value === item && (
              <motion.span
                aria-hidden
                className="sliding-indicator"
                layoutId="active"
                transition={snappySpring}
              />
            )}
            {caption ? caption(item) : item}
          </button>
        ))}
      </div>
    </LayoutGroup>
  );
}

export function Levels({
  label = "Level",
  disabled,
  value,
  change,
}: {
  label?: string;
  disabled?: boolean;
  value: LevelFilter;
  change: (v: LevelFilter) => void;
}) {
  return (
    <Switch<LevelFilter>
      label={label}
      disabled={disabled}
      items={["All", "A1", "A2", "B1", "B2"]}
      value={value}
      change={change}
    />
  );
}

export function LevelSelect({
  label = "Level",
  disabled,
  value,
  change,
}: Parameters<typeof Levels>[0]) {
  return (
    <select
      aria-label={label}
      className="compact-level"
      disabled={disabled}
      value={value}
      onChange={(e) => change(e.target.value as LevelFilter)}
    >
      {["All", "A1", "A2", "B1", "B2"].map((l) => (
        <option key={l} value={l}>
          {l}
        </option>
      ))}
    </select>
  );
}
