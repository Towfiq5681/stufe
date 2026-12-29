import { useRef, useLayoutEffect } from "react";
import type { LevelFilter } from "@/types/srs";

export function matches(value: string, target: string) {
  const normalize = (s: string) =>
    s.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("de-DE");
  return normalize(value) === normalize(target);
}

export function Switch<T extends string>({
  label,
  items,
  value,
  change,
}: {
  label: string;
  items: readonly T[];
  value: T;
  change: (v: T) => void;
}) {
  return (
    <div className="gym-switch" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          type="button"
          key={item}
          aria-pressed={value === item}
          onClick={() => change(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function Levels({
  value,
  change,
}: {
  value: LevelFilter;
  change: (v: LevelFilter) => void;
}) {
  return (
    <Switch<LevelFilter>
      label="Level"
      items={["All", "A1", "A2", "B1", "B2"]}
      value={value}
      change={change}
    />
  );
}

export function GermanInput({
  label,
  value,
  change,
  locked,
  expected,
}: {
  label: string;
  value: string;
  change: (v: string) => void;
  locked: boolean;
  expected?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const caret = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (caret.current !== null) {
      ref.current?.setSelectionRange(caret.current, caret.current);
      caret.current = null;
    }
  });
  const result = expected
    ? matches(value, expected)
      ? "correct"
      : "wrong"
    : undefined;
  function insert(letter: string) {
    const input = ref.current!;
    const pos = input.selectionStart ?? value.length;
    change(
      value.slice(0, pos) + letter + value.slice(input.selectionEnd ?? pos),
    );
    input.focus();
    caret.current = pos + 1;
    input.setSelectionRange(pos + 1, pos + 1);
  }
  return (
    <div className="gym-field" data-result={result}>
      <label>
        {label}
        <input
          lang="de"
          required
          pattern=".*\S.*"
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          autoCorrect="off"
          ref={ref}
          value={value}
          readOnly={locked}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      {expected ? (
        <p role="status">
          {result === "correct" ? "Correct" : "Expected"} ·{" "}
          <b lang="de">{expected}</b>
        </p>
      ) : (
        <div className="gym-letters">
          {[..."äöüß"].map((c) => (
            <button
              type="button"
              key={c}
              disabled={locked}
              aria-label={"Insert " + c + " in " + label}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insert(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
