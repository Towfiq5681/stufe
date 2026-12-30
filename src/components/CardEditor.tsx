"use client";
import TouchButton from "@/components/TouchButton";
import { useState } from "react";
import { X } from "lucide-react";
import { parts, type VocabCard, type LevelFilter } from "@/types/srs";
import { stages } from "@/lib/curriculum-plan";
import { validateCard, cardKey, customCard } from "@/lib/csv-import";
import { vocabSeed } from "@/data/vocab-seed";
const levels = ["All", ...stages.map((s) => s.level)];
const names = {
  noun: "Noun",
  verb: "Verb",
  adj: "Adjective",
  adverb: "Adverb",
  phrase: "Phrase",
};
export default function CardEditor({
  card,
  filter,
  existing,
  save,
  close,
}: {
  card?: VocabCard;
  filter: LevelFilter;
  existing: VocabCard[];
  save: (card: VocabCard) => void;
  close: () => void;
}) {
  const [kind, setKind] = useState<string>(card?.partOfSpeech ?? "noun");
  const [error, setError] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const values = Object.fromEntries(
          Array.from(data, ([key, value]) => [key, String(value).trim()]),
        );
        const draft = validateCard({ gender: "", plural: "", ...values });
        if (!draft) {
          setError(
            "Enter a German term beyond the article and an English meaning.",
          );
          return;
        }
        if (
          [...vocabSeed, ...existing].some(
            (c) => c.id !== card?.id && cardKey(c) === cardKey(draft),
          )
        ) {
          setError(
            "This term already exists at this level for this part of speech.",
          );
          return;
        }
        if (
          card?.caseHint &&
          card.german === draft.german &&
          card.partOfSpeech === draft.partOfSpeech
        )
          draft.caseHint = card.caseHint;
        save(customCard(draft, card?.id));
      }}
    >
      <div className="flex items-center justify-between">
        <h2 id="editor-title">{card ? "Edit card" : "Add card"}</h2>
        <button type="button" aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-4">
        <label>
          Part of speech
          <select
            name="partOfSpeech"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
          >
            {parts.map((part) => (
              <option key={part} value={part}>
                {names[part]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Level
          <select
            name="level"
            defaultValue={card?.level ?? (filter === "All" ? "A1" : filter)}
          >
            {levels.slice(1).map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        {kind === "noun" && (
          <>
            <label>
              Article
              <select name="gender" required defaultValue={card?.gender ?? ""}>
                <option value="" disabled>
                  Choose
                </option>
                <option>der</option>
                <option>die</option>
                <option>das</option>
              </select>
            </label>
            <label>
              Plural (optional)
              <input name="plural" defaultValue={card?.plural ?? ""} />
            </label>
          </>
        )}
      </div>
      <label>
        German
        <input
          name="german"
          defaultValue={card?.german ?? ""}
          aria-required="true"
        />
      </label>
      <label>
        English
        <input
          name="english"
          defaultValue={card?.english ?? ""}
          aria-required="true"
        />
      </label>
      <label>
        German example (optional)
        <input name="exampleDe" defaultValue={card?.exampleDe ?? ""} />
      </label>
      <label>
        Translation (optional)
        <input name="exampleEn" defaultValue={card?.exampleEn ?? ""} />
      </label>
      {error && (
        <p className="text-sm mt-3" role="alert">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-5 mt-6">
        <button type="button" onClick={close}>
          Cancel
        </button>
        <TouchButton className="save">{card ? "Save changes" : "Save card"}</TouchButton>
      </div>
    </form>
  );
}
