"use client";
import Disclosure from "./Disclosure";
import { useEffect, useState, useRef } from "react";
import { Check, Copy, Pause, Play, RotateCcw, Plus } from "lucide-react";
import { outputPrompts, type OutputPrompt } from "@/data/output-prompts";
import { useProgress } from "@/lib/use-progress";
import { localDate } from "@/lib/curriculum-plan";
import { clockLabel } from "@/lib/daily-timers";
import { Grader, SpeakingGrader } from "./AiFeedback";
import Speaker from "./Speaker";

function LabTimer({ minutes }: { minutes: number }) {
  const total = minutes * 60000;
  const [remaining, setRemaining] = useState(total);
  const [deadline, setDeadline] = useState<number | null>(null);
  useEffect(() => {
    if (deadline === null) return;
    let handle: ReturnType<typeof setTimeout>;
    function refresh() {
      clearTimeout(handle);
      const left = Math.max(0, Number(deadline) - Date.now());
      setRemaining(left);
      if (left === 0) setDeadline(null);
      else handle = setTimeout(refresh, left % 1000 || 1000);
    }
    handle = setTimeout(refresh, 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(handle);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [deadline]);
  function toggle() {
    if (deadline === null) setDeadline(Date.now() + remaining);
    else {
      setRemaining(Math.max(0, deadline - Date.now()));
      setDeadline(null);
    }
  }
  return (
    <div className="lab-clock">
      <span className="num" role="timer">
        {clockLabel(remaining)}
      </span>
      <button disabled={!remaining} onClick={toggle}>
        {deadline === null ? <Play size={15} /> : <Pause size={15} />}
        {deadline === null ? "Start" : "Pause"}
      </button>
      <button
        onClick={() => {
          setDeadline(null);
          setRemaining(total);
        }}
      >
        <RotateCcw size={15} />
        Reset
      </button>
    </div>
  );
}

export default function OutputLab({
  active,
  initialLevel,
  initialMode,
}: {
  active: boolean;
  initialLevel?: import("@/types/learning").CEFRLevel;
  initialMode: OutputPrompt["mode"];
}) {
  const [level, setLevel] = useState<string>(initialLevel ?? "All");
  const [mode, setMode] = useState<OutputPrompt["mode"]>(initialMode);
  const [id, setId] = useState("");
  const options = outputPrompts.filter(
    (p) => p.mode === mode && (level === "All" || p.level === level),
  );
  const prompt = options.find((p) => p.id === id) ?? options[0];
  return (
    <section className="output-lab">
      <div className="review-tools">
        <div className="filters" role="group" aria-label="Output level">
          {["All", "A1", "A2", "B1", "B2"].map((l) => (
            <button
              key={l}
              aria-pressed={level === l}
              onClick={() => {
                setLevel(l);
                setId(prompt.id);
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="filters lab-mode" role="group" aria-label="Output mode">
          {(["writing", "speaking"] as const).map((m) => (
            <button
              key={m}
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {m === "writing" ? "Writing" : "Speaking"}
            </button>
          ))}
        </div>
      </div>
      <div className="panel">
        <div className="lab-bar">
          <select
            aria-label="Choose prompt"
            lang="de"
            value={prompt.id}
            onChange={(e) => setId(e.target.value)}
          >
            {options.map((p) => (
              <option key={p.id} value={p.id}>
                {p.level} · {p.title}
              </option>
            ))}
          </select>
          <LabTimer key={prompt.id} minutes={prompt.targetMinutes} />
        </div>
        <Exercise active={active} key={prompt.id} prompt={prompt} />
      </div>
    </section>
  );
}

function Exercise({
  prompt: p,
  active,
}: {
  prompt: OutputPrompt;
  active: boolean;
}) {
  const { state, update, unsaved, userEmail } = useProgress();
  const editor = useRef<HTMLTextAreaElement>(null);
  const [english, setEnglish] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [checked, setChecked] = useState<string[]>([]);
  if (!state) return null;
  const { progress } = state;
  // The prompt-keyed store is the editor value. Timer renders never reset it.
  const draft = progress.outputDrafts[p.id];
  const text = draft?.text ?? "";
  const words = text.match(/\S+/gu)?.length ?? 0;
  const writing = p.mode === "writing";
  function save(value: string) {
    setCopyStatus("");
    update((current, stamp) => ({
      ...current,
      outputDrafts: {
        ...current.outputDrafts,
        [p.id]: { text: value, updatedAt: stamp },
      },
    }));
  }
  function insert(phrase: string) {
    const field = editor.current;
    if (!field) return;
    const before = text.slice(0, field.selectionStart),
      after = text.slice(field.selectionEnd);
    const prefix = before + (/\S$/.test(before) ? " " : "") + phrase;
    const value = prefix + (/^\S/.test(after) ? " " : "") + after;
    save(value);
    field.focus();
    requestAnimationFrame(() =>
      field.setSelectionRange(prefix.length, prefix.length),
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Copied");
    } catch {
      editor.current?.select();
      setCopyStatus("Text selected. Copy it manually.");
    }
  }
  const counts = progress.dailyOutputCounts;
  function mark() {
    const today = localDate();
    update((current) => ({
      ...current,
      dailyOutputCounts: {
        ...current.dailyOutputCounts,
        [today]: (current.dailyOutputCounts[today] ?? 0) + 1,
      },
    }));
  }
  return (
    <div className={writing ? "lab-grid" : "lab-talk"}>
      <div>
        <div className="lab-heading">
          <h2>{writing ? "Writing task" : "Speaking task"}</h2>
          <button aria-expanded={english} onClick={() => setEnglish(!english)}>
            {english ? "Hide English" : "Show English"}
          </button>
        </div>
        <p lang="de">{p.promptDe}</p>
        {english && <p className="text-secondary">{p.promptEn}</p>}
        <div className="lab-heading">
          <h3>Content points</h3>
          <span className="num">
            {checked.length} / {p.bullets.length}
          </span>
        </div>
        {p.bullets.map((b) => (
          <label key={b} lang="de">
            <input
              type="checkbox"
              checked={checked.includes(b)}
              onChange={(e) =>
                setChecked(
                  e.target.checked
                    ? [...checked, b]
                    : checked.filter((v) => v !== b),
                )
              }
            />
            {b}
          </label>
        ))}
        <Disclosure title="Redemittel">
          {p.redemittel.map((r) => (
            <div className="lab-phrase" key={r} lang="de">
              {writing ? (
                <button aria-label={"Insert " + r} onClick={() => insert(r)}>
                  <Plus size={16} />
                  {r}
                </button>
              ) : (
                <span>{r}</span>
              )}
              <Speaker text={r} label={"Listen to " + r} />
            </div>
          ))}
        </Disclosure>
      </div>
      {writing ? (
        <div className="lab-draft">
          <div className="lab-heading">
            <h2 id="draft-label">Your draft</h2>
            <span className="num" data-met={words >= p.targetWords}>
              {words} / {p.targetWords} words
            </span>
          </div>
          <textarea
            ref={editor}
            aria-labelledby="draft-label"
            lang="de"
            value={text}
            onChange={(e) => save(e.target.value)}
            placeholder="Hier schreiben …"
          />
          <div className="lab-actions">
            <small role="status">
              {copyStatus ||
                (unsaved
                  ? "Storage unavailable"
                  : draft
                    ? "Draft saved"
                    : "Saves as you type")}
            </small>
            <button className="save" disabled={!text.trim()} onClick={copy}>
              <Copy size={16} />
              Copy text
            </button>
          </div>
          <Grader
            key={userEmail ?? "guest"}
            promptId={p.id}
            text={text}
            signedIn={!!userEmail}
          />
        </div>
      ) : (
        <>
          {" "}
          <SpeakingGrader
            key={userEmail ?? "guest"}
            active={active}
            prompt={p}
            signedIn={!!userEmail}
            mark={mark}
          />{" "}
          <div className="lab-actions">
            <span role="status">
              <span className="num">{counts[state.today] ?? 0}</span> practiced
              today
            </span>
            <button className="save" onClick={mark}>
              <Check size={17} />
              Mark practiced
            </button>
          </div>
        </>
      )}
    </div>
  );
}
