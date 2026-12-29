import { useSlidingIndicator } from "@/lib/use-sliding-indicator";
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
  const track = useSlidingIndicator(value);
  return (
    <div ref={track} className="segments" role="group" aria-label={label}>
      <span aria-hidden className="sliding-indicator" />
      {items.map((item) => (
        <button
          type="button"
          key={item}
          disabled={disabled}
          aria-pressed={value === item}
          onClick={() => change(item)}
        >
          {caption ? caption(item) : item}
        </button>
      ))}
    </div>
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
