"use client";

import { Download, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { exportBackup, readBackup, restoreBackup } from "@/lib/export-import";
import { currentKey } from "@/lib/storage";
import type { UserProgress } from "@/types/learning";

export default function BackupControls({
  progress,
  restored,
}: {
  progress: UserProgress;
  restored: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function choose(file: File) {
    const key = currentKey();
    setBusy(true);
    setError("");
    try {
      const backup = await readBackup(file);
      if (!input.current || input.current.closest("dialog")?.open === false || currentKey() !== key)
        return;
      if (
        !window.confirm(
          "Replace your current progress with this backup? It contains " +
            backup.completedLessonIds.length +
            " completed lessons and " +
            backup.customCards.length +
            " custom cards. This also replaces synced progress when signed in. This cannot be undone.",
        )
      )
        return;
      try {
        restoreBackup(backup);
        restored();
      } catch {
        setError(
          "Could not save the backup. Check your browser storage and try again.",
        );
      }
    } catch {
      setError(
        "This file is not a valid Stufe JSON backup. Your progress is unchanged.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="backup-tools" aria-label="Progress backup">
      <h3>Progress backup</h3>
      <p>
        Includes all saved study data, including personal drafts. Keep the file
        private.
      </p>
      <div>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setError("");
            try {
              exportBackup(progress);
            } catch {
              setError(
                "Could not create a backup. Check your progress and try again.",
              );
            }
          }}
        >
          <Download size={16} aria-hidden />
          Export backup (JSON)
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          <Upload size={16} aria-hidden />
          {busy ? "Checking backup…" : "Restore backup (JSON)"}
        </button>
      </div>
      <input
        ref={input}
        type="file"
        hidden
        aria-label="Choose JSON backup"
        accept=".json,application/json"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void choose(file);
        }}
      />
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
