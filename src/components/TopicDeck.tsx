"use client";
import TouchButton from "@/components/TouchButton";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { StudyLink as Link } from "./OfflineSupport";
import type { CEFRLevel } from "@/types/learning";
import type { VocabCard } from "@/types/srs";
import type { GeneratedCard } from "@/lib/ai-schema";
import { customCard } from "@/lib/csv-import";
import { vocabSeed } from "@/data/vocab-seed";
import { caseHint } from "@/data/vocab/governance";
import { requestAi } from "./AiFeedback";

const parts = {
  Noun: "noun",
  Verb: "verb",
  Adjective: "adj",
  Phrase: "phrase",
  Adverb: "adverb",
} as const;
function word(value: string) {
  return value
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("de-DE");
}
function asCard(item: GeneratedCard, level: CEFRLevel) {
  return customCard({
    ...item,
    level,
    partOfSpeech: parts[item.partOfSpeech],
    plural: item.plural ?? undefined,
    caseHint: item.caseHint ?? undefined,
  });
}
const builtInWords = new Set(vocabSeed.map(c => word(c.german)));
export default function TopicDeck({
  signedIn,
  existing,
  add,
}: {
  signedIn: boolean;
  existing: VocabCard[];
  add: (cards: VocabCard[]) => void;
}) {
  const [level, setLevel] = useState<CEFRLevel>("A1");
  const [topic, setTopic] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<VocabCard[]>([]);
  const [excluded, setExcluded] = useState<Set<string>>(new Set());
  const known = new Set([...existing.map(c => word(c.german)), ...builtInWords]);
  const duplicate = (c: VocabCard) => known.has(word(c.german));
  const selected = preview.filter((c) => !duplicate(c) && !excluded.has(c.id));
  async function generate() {
    if (busy) return;
    const subject = topic.trim();
    if (
      subject.length < 2 ||
      subject.length > 80 ||
      !/[\p{L}]/u.test(subject)
    ) {
      setError("Enter a topic of 2–80 characters that includes a word.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const focus = word(subject);
      const existingWords = [...known]
        .filter((w) => w.length <= 120)
        .sort((a, b) => Number(b.includes(focus)) - Number(a.includes(focus)))
        .slice(0, 50);
      const items = await requestAi({
        mode: "generate_vocab_cards",
        level,
        topic: subject,
        existingWords,
      });
      setPreview(items.map((item) => asCard(item, level)));
      setExcluded(new Set());
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Couldn’t generate cards. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="panel generator topic-deck">
      <h2 className="flex items-center gap-2"><Sparkles size={16} aria-hidden />Generate topic deck (AI)</h2>
      {signedIn ? (
        <form
          className="generator-fields"
          onSubmit={(e) => {
            e.preventDefault();
            void generate();
          }}
        >
          <select
            aria-label="Topic deck level"
            disabled={busy}
            value={level}
            onChange={(e) => {
              setLevel(e.target.value as CEFRLevel);
              setPreview([]);
            }}
          >
            {["A1", "A2", "B1", "B2"].map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <input
            type="text"
            maxLength={80}
            aria-label="Vocabulary topic"
            placeholder="Arztbesuch, Wohnungssuche, Klimawandel..."
            value={topic}
            disabled={busy}
            onChange={(e) => {
              setTopic(e.target.value);
              setPreview([]);
              setError("");
            }}
          />
          <TouchButton className="save" disabled={busy}>
            {busy ? "Generating…" : "Generate 10 cards"}
          </TouchButton>
        </form>
      ) : (
        <Link className="ai-link" href="/login">
          Sign in to generate flashcards
        </Link>
      )}
      {error && <p role="alert">{error}</p>}
      {preview.length > 0 && (
        <div className="preview-list">
          <p role="status">
            {preview.length} cards · {preview.filter(duplicate).length}{" "}
            duplicates skipped
          </p>
          {preview.map((c) => {
            const dupe = duplicate(c);
            const hint = caseHint(c);
            return (
              <label key={c.id}>
                <input
                  type="checkbox"
                  disabled={busy || dupe}
                  checked={!dupe && !excluded.has(c.id)}
                  onChange={(e) => {
                    const next = new Set(excluded);
                    if (e.target.checked) next.delete(c.id);
                    else next.add(c.id);
                    setExcluded(next);
                  }}
                />
                <span>
                  <strong lang="de">
                    {c.gender && (
                      <span className="article" data-gender={c.gender}>
                        {c.gender}
                      </span>
                    )}
                    {c.german}
                    {hint && (
                      <>
                        {" "}
                        <span className="case-hint">{hint}</span>
                      </>
                    )}
                  </strong>
                  {c.plural && (
                    <small>
                      Plural <span lang="de">{c.plural}</span>
                    </small>
                  )}
                  {dupe && <small className="seed-label">Duplicate</small>}
                  <span>{c.english}</span>
                  <span lang="de">{c.exampleDe}</span>
                </span>
              </label>
            );
          })}
          <div className="preview-actions">
            <TouchButton
              className="save"
              disabled={busy || !selected.length}
              onClick={() => {
                add(selected);
                setPreview([]);
              }}
            >
              Add selected cards ({selected.length})
            </TouchButton>
            <TouchButton
              className="reset"
              disabled={busy}
              onClick={() => setPreview([])}
            >
              Discard
            </TouchButton>
          </div>
        </div>
      )}
    </section>
  );
}
