"use client";
import TouchButton from "@/components/TouchButton";
import { useMemo, useState, useRef } from "react";
import { X } from "lucide-react";
import { csvHeader, parseCsv, customCard } from "@/lib/csv-import";
import type { VocabCard } from "@/types/srs";

export default function CsvImporter({
  existing,
  save,
  close,
}: {
  existing: VocabCard[];
  save: (cards: VocabCard[]) => void;
  close: () => void;
}) {
  const [copyStatus, setCopyStatus] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const readId = useRef(0);
  const {
    ready,
    invalid,
    duplicates,
    error: headerError,
  } = useMemo(() => parseCsv(text, existing), [text, existing]);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready.length && !loading && !error)
          save(ready.map((card) => customCard(card)));
      }}
    >
      <div className="flex items-center justify-between">
        <h2 id="editor-title">Import vocabulary</h2>
        <button type="button" aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      <p className="text-secondary text-sm mt-4">
        Use this header in the first row.
      </p>
      <div className="csv-header-row">
        <code className="csv-header" tabIndex={0}>
          {csvHeader}
        </code>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(csvHeader);
              setCopyStatus("Header copied.");
            } catch {
              setCopyStatus(
                "Clipboard unavailable. Select the header and copy it manually.",
              );
            }
          }}
        >
          Copy header
        </button>
      </div>
      <span className="text-sm text-secondary" role="status">
        {copyStatus}
      </span>
      <label>
        CSV file
        <input
          type="file"
          accept=".csv,text/csv"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const id = ++readId.current;
            setLoading(true);
            setError("");
            setText("");
            try {
              if (!/\.csv$/i.test(file.name)) throw Error();
              const value = new TextDecoder("utf-8", { fatal: true }).decode(
                await file.arrayBuffer(),
              );
              if (id === readId.current) setText(value);
            } catch {
              if (id === readId.current)
                setError("Choose a UTF-8 .csv file or paste the text below.");
            } finally {
              if (id === readId.current) setLoading(false);
            }
          }}
        />
      </label>
      <label>
        Or paste CSV text
        <textarea
          rows={6}
          spellCheck={false}
          value={text}
          disabled={loading}
          onChange={(e) => {
            setError("");
            setText(e.target.value);
          }}
        />
      </label>
      {error || (text && headerError) ? (
        <p role="alert">
          {error ||
            "The first row must match the eight column names above, in order."}
        </p>
      ) : (
        <div aria-live="polite" className="csv-summary">
          <span className="num">{ready.length}</span> ready to import ·{" "}
          <span className="num">{duplicates}</span> duplicates skipped ·{" "}
          <span className="num">{invalid.length}</span> invalid rows
          {invalid.length > 0 && (
            <p>
              Check rows{" "}
              <span className="num">
                {invalid.slice(0, 12).join(", ")}
                {invalid.length > 12 ? "…" : ""}
              </span>
            </p>
          )}
        </div>
      )}
      <div className="flex justify-end gap-5 mt-5">
        <button type="button" onClick={close}>
          Cancel
        </button>
        <TouchButton className="save" disabled={!ready.length || loading || !!error}>
          Import cards
        </TouchButton>
      </div>
    </form>
  );
}
