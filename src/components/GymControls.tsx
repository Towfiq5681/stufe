import { useRef, useLayoutEffect } from "react";

export function matches(value: string, target: string) {
  const normalize = (s: string) =>
    s.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("de-DE");
  return normalize(value) === normalize(target);
}

export function GermanInput({
  label,
  value,
  change,
  locked,
  expected,
  shared,
}: {
  label: string;
  value: string;
  change: (v: string) => void;
  locked: boolean;
  expected?: string;
  shared?: {
    register: (node: HTMLInputElement | null) => void;
    activate: () => void;
  };
}) {
  const ref = useRef<HTMLInputElement>(null);
  const result = expected
    ? matches(value, expected)
      ? "correct"
      : "wrong"
    : undefined;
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
          ref={shared?.register ?? ref}
          onFocus={shared?.activate}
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
        !shared && (
          <GermanLetters
            input={() => ref.current}
            label={label}
            locked={locked}
            change={change}
          />
        )
      )}
    </div>
  );
}

export function GermanLetters({
  input,
  label,
  change,
  locked = false,
}: {
  input: () => HTMLInputElement | null;
  label: string;
  change: (value: string) => void;
  locked?: boolean;
}) {
  const caret = useRef<{ node: HTMLInputElement; pos: number } | null>(null);
  useLayoutEffect(() => {
    if (caret.current) {
      const { node, pos } = caret.current;
      node.setSelectionRange(pos, pos);
      caret.current = null;
    }
  });
  function insert(c: string) {
    const node = input();
    if (!node || node.readOnly) return;
    const pos = node.selectionStart ?? node.value.length;
    const end = node.selectionEnd ?? pos;
    const next = node.value.slice(0, pos) + c + node.value.slice(end);
    node.focus();
    if (next === node.value) {
      node.setSelectionRange(pos + 1, pos + 1);
      return;
    }
    caret.current = { node, pos: pos + 1 };
    change(next);
  }
  return (
    <div
      className="gym-letters"
      role="group"
      aria-label={"German characters for " + label}
    >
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
  );
}
