import TouchButton from "@/components/TouchButton";
import { type RecordDrill } from "@/lib/mistakes";
import { LevelSelect } from "./SegmentedControl";
import { useRef, useState } from "react";
import { verbs } from "@/data/irregular-verbs";
import type { LevelFilter } from "@/types/srs";
import Speaker from "./Speaker";
import { GermanLetters, GermanInput, matches } from "./GymControls";

const fields = ["present3sg", "praeteritum", "perfekt"] as const;
const labels = [
  "er/sie (Präsens)",
  "Präteritum",
  "Perfekt (hat/ist + Partizip II)",
];
function Reference({ list }: { list: typeof verbs }) {
  const [search, setSearch] = useState("");
  const results = list.filter((v) =>
    [v.infinitive, v.english, ...fields.map((k) => v[k])].some((s) =>
      s.toLowerCase().includes(search.trim().toLowerCase()),
    ),
  );
  return (
    <section className="panel gym-card">
      <label>
        Search German or English
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <p role="status">
        {results.length} {results.length === 1 ? "verb" : "verbs"}
      </p>
      <table className="gym-table">
        <thead>
          <tr>
            <th>Infinitive</th>
            <th>Präsens</th>
            <th>Präteritum</th>
            <th>Perfekt</th>
          </tr>
        </thead>
        <tbody>
          {results.map((v) => (
            <tr key={v.infinitive}>
              <th scope="row">
                {v.infinitive}{" "}
                <Speaker
                  text={[v.infinitive, ...fields.map((k) => v[k])].join(". ")}
                  label={"Hear " + v.infinitive + " and its forms"}
                />
                <small>
                  {v.level} · {v.english}
                </small>
              </th>
              {fields.map((k, i) => (
                <td
                  key={k}
                  lang="de"
                  data-label={["Präsens", "Präteritum", "Perfekt"][i]}
                >
                  {v[k]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function VerbTrainer({
  initialLevel,
  save,
}: {
  initialLevel?: LevelFilter;
  save: RecordDrill;
}) {
  const [view, setView] = useState<"Drill mode" | "Reference table">(
    "Drill mode",
  );
  const [level, setLevel] = useState<LevelFilter>(initialLevel ?? "All");
  const [index, setIndex] = useState(0);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const [focused, focus] = useState(0);
  const [answers, setAnswers] = useState(["", "", ""]);
  const [checked, setChecked] = useState(false);
  const list = verbs.filter((v) => level === "All" || v.level === level);
  const verb = list[index];
  const ready = answers.every((s) => s.trim());
  function reset() {
    focus(0);
    setChecked(false);
    setAnswers(["", "", ""]);
  }
  return (
    <>
      <div className="gym-row">
        <LevelSelect
          value={level}
          change={(l) => {
            if (l !== level) {
              setLevel(l);
              reset();
              setIndex(0);
            }
          }}
        />
        <button
          className="tool-trigger verb-view"
          onClick={() =>
            setView(view === "Drill mode" ? "Reference table" : "Drill mode")
          }
        >
          {view === "Drill mode" ? "Reference" : "Drill"}
        </button>
      </div>
      {view === "Reference table" ? (
        <Reference list={list} />
      ) : (
        <section className="panel gym-card">
          <div className="flex justify-between">
            <span className="gym-tag">
              {verb.level} · Third person singular
            </span>
            <span className="num">
              {index + 1} / {list.length}
            </span>
          </div>
          <h2 lang="de">
            {verb.infinitive}{" "}
            <Speaker text={verb.infinitive} label="Hear infinitive" />
          </h2>
          <p>{verb.english}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (checked || !ready) return;
              setChecked(true);
              save(
                fields.map((k, i) => ({
                  source: "verb",
                  category: "verb",
                  level: verb.level,
                  prompt: verb.infinitive + " · " + labels[i],
                  userAnswer: answers[i],
                  correctAnswer: verb[k],
                  ruleNote: verb.exampleDe,
                  right: matches(answers[i], verb[k]),
                })),
              );
            }}
          >
            <div className="gym-forms">
              {fields.map((k, i) => (
                <GermanInput
                  key={k}
                  shared={{
                    register: (node) => {
                      inputs.current[i] = node;
                    },
                    activate: () => focus(i),
                  }}
                  label={labels[i]}
                  value={answers[i]}
                  change={(s) =>
                    setAnswers(answers.map((a, n) => (n === i ? s : a)))
                  }
                  locked={checked}
                  expected={checked ? verb[k] : undefined}
                />
              ))}
            </div>
            {!checked && (
              <GermanLetters
                label={labels[focused]}
                input={() => inputs.current[focused]}
                change={(s) =>
                  setAnswers((a) => a.map((v, i) => (i === focused ? s : v)))
                }
              />
            )}
            {checked && (
              <div className="gym-note" role="status">
                <p lang="de">
                  {verb.exampleDe}{" "}
                  <Speaker text={verb.exampleDe} label="Play verb example" />
                </p>
                {[
                  "können",
                  "dürfen",
                  "mögen",
                  "müssen",
                  "sollen",
                  "wollen",
                ].includes(verb.infinitive) &&
                  "This participle is for the modal used alone. With another infinitive, use a double infinitive, as in „Er hat arbeiten müssen.“"}
              </div>
            )}
            <div className="gym-actions">
              {checked ? (
                <TouchButton
                  type="button"
                  key="advance"
                  className="save"
                  onClick={() => {
                    reset();
                    setIndex((index + 1) % list.length);
                  }}
                >
                  {index + 1 === list.length ? "Start again" : "Next verb"}
                </TouchButton>
              ) : (
                <TouchButton type="submit" className="save" disabled={!ready}>
                  Check answer
                </TouchButton>
              )}
            </div>
          </form>
        </section>
      )}
    </>
  );
}
