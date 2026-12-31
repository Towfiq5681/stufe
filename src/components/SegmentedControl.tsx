import AppleToggleBar, { GlassLens } from "./AppleToggleBar";
import type { LevelFilter } from "@/types/srs";
export function Switch<T extends string | number>({
  label,
  items,
  disabled = false,
  caption,
  fixedPair = false,
  value,
  change,
}: {
  label: string;
  disabled?: boolean;
  fixedPair?: boolean;
  caption?: (item: T) => string;
  items: readonly T[];
  value: T;
  change: (v: T) => void;
}) {
  return (
    <AppleToggleBar className={fixedPair ? "segments fixed-pair" : "segments"} label={label}>
      {fixedPair && <GlassLens right={value === items[1]} />}
      {items.map((item) => (
        <button
          type="button"
          key={item}
          disabled={disabled}
          aria-pressed={value === item}
          onClick={() => change(item)}
        >
          {!fixedPair && value === item && <GlassLens />}
          <span className="glass-content">
            {caption ? caption(item) : item}
          </span>
        </button>
      ))}
    </AppleToggleBar>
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
