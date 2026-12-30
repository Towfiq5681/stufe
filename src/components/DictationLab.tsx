import TouchButton from "@/components/TouchButton";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { dictation, type DictationItem } from "@/data/dictation";
import { dictationDiff } from "@/lib/dictation-diff";
import { capture } from "@/lib/mistakes";
import { localDate } from "@/lib/curriculum-plan";
import { useProgress } from "@/lib/use-progress";
import { GermanLetters } from "./GymControls";
import {
  ListeningLine,
  ReferenceBar,
  useReference,
  type LabProps,
} from "./ListeningLine";

export default function DictationLab({ initialLevel, active }: LabProps) {
  return (
    <ListeningLine initialLevel={initialLevel} items={dictation}>
      {(item, next) => <Exercise active={active} item={item} next={next} />}
    </ListeningLine>
  );
}
function Exercise({
  active,
  item,
  next,
}: {
  active: boolean;
  item: DictationItem;
  next: () => void;
}) {
  const { update } = useProgress();
  const voice = useReference(active, item.german);
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState<ReturnType<typeof dictationDiff>>();
  function check() {
    if (result || !text.trim()) return;
    const diff = dictationDiff(item.german, text);
    const right = diff.accuracy >= 85;
    setResult(diff);
    const day = localDate();
    update((p, stamp) => ({
      ...p,
      mistakes: capture(
        p.mistakes,
        [
          {
            source: "dictation",
            category:
              item.focusTag === "Articles"
                ? "gender"
                : /case|ending|pronoun|prepositional/i.test(item.focusTag)
                  ? "case"
                  : "vocab",
            level: item.level,
            key: item.id,
            prompt: item.english,
            userAnswer: text,
            correctAnswer: item.german,
            ruleNote: item.trapNote,
            right,
          },
        ],
        stamp,
      ),
      dailyDictationCounts: {
        ...p.dailyDictationCounts,
        [day]: (p.dailyDictationCounts[day] ?? 0) + 1,
      },
      dailyListeningCounts: right
        ? {
            ...p.dailyListeningCounts,
            [day]: (p.dailyListeningCounts[day] ?? 0) + 1,
          }
        : p.dailyListeningCounts,
    }));
  }
  return (
    <>
      <div>
        <small>
          {item.level} · {item.focusTag}
        </small>
        <h2>Diktat</h2>
        <p>
          Type what you hear.{" "}
          {item.focusTag === "Clock time" ? "Use HH:MM followed by Uhr. " : ""}
          Punctuation is optional.
        </p>
      </div>
      <ReferenceBar voice={voice} slow={0.75} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
      >
        <label>
          Your dictation
          <input
            lang="de"
            ref={input}
            maxLength={500}
            value={text}
            readOnly={!!result}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        {!result && (
          <div className="line-row">
            <GermanLetters
              label="dictation"
              change={setText}
              input={() => input.current}
            />
            <TouchButton className="save" disabled={!text.trim()}>
              Check dictation
            </TouchButton>
          </div>
        )}
      </form>
      {result && (
        <div className="line-feedback" role="status">
          <div className="line-row">
            <strong className="num">{result.accuracy}% accuracy</strong>
            <small>
              {result.accuracy >= 85
                ? "Listening session counted"
                : "Saved to Fehlerbuch"}
            </small>
          </div>
          <div className="diff-words" lang="de">
            {result.tokens.map(({ kind, expected, typed }, i) => (
              <span key={i} data-kind={kind}>
                {kind === "exact" ? (
                  expected
                ) : (
                  <>
                    <del>{typed || "—"}</del>
                    <b>{expected || "Remove"}</b>
                  </>
                )}
              </span>
            ))}
          </div>
          <p>
            <strong lang="de">{item.german}</strong>
            <br />
            {item.english}
          </p>
          <p>{item.trapNote}</p>
          <small>Near-misses earn half credit. Aim for 85%.</small>
          <div className="line-row">
            <TouchButton
              className="reset"
              onClick={() => {
                setResult(undefined);
                setText("");
                input.current?.focus();
              }}
            >
              Try again
            </TouchButton>
            <TouchButton className="save" onClick={next}>
              Next sentence <ArrowRight size={16} />
            </TouchButton>
          </div>
        </div>
      )}
    </>
  );
}
