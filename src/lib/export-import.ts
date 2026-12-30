import { localDate } from "./curriculum-plan";
import { caseHint } from "@/data/vocab/governance";
import { exportProgressJson, importProgressJson, parse } from "./storage";
import type { UserProgress } from "@/types/learning";
import type { VocabCard } from "@/types/srs";

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime + ";charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
}

export function exportBackup(progress: UserProgress) {
  download(
    "stufe-backup-" + localDate() + ".json",
    exportProgressJson(progress),
    "application/json",
  );
}

export async function readBackup(file: File) {
  const text = (await file.text()).replace(/^\uFEFF/, "");
  return parse(text).progress;
}

export function restoreBackup(snapshot: UserProgress) {
  return importProgressJson(JSON.stringify(snapshot));
}

function field(value: string) {
  const clean = value.replace(/[\t\n\r\u2028\u2029]+/g, " ").trim();
  // Quote literal double quotes and comment-like fields for Anki's text importer.
  return /^#|"/.test(clean) ? '"' + clean.replaceAll('"', '""') + '"' : clean;
}

export function ankiRows(cards: readonly VocabCard[]) {
  return cards
    .map((card) => {
      const front = [card.gender, card.german].filter(Boolean).join(" ");
      const plural = card.plural?.trim();
      const back = [
        card.english,
        plural && !/^(?:—|-|no plural)$/i.test(plural)
          ? "Plural: die " + plural.replace(/^die\s+/i, "")
          : "",
        caseHint(card),
        card.exampleDe.trim() && "„" + card.exampleDe.trim() + "“",
      ]
        .filter(Boolean)
        .join(" · ");
      const tag = card.isCustom
        ? "Custom"
        : (card.theme?.split(" ")[0] ?? "General");
      return [front, back, "Stufe::" + card.level + "::" + tag]
        .map(field)
        .join("\t");
    })
    .join("\n");
}

export function exportAnki(cards: readonly VocabCard[]) {
  if (cards.length)
    download(
      "stufe-anki-" + localDate() + ".tsv",
      ankiRows(cards),
      "text/tab-separated-values",
    );
}
