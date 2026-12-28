import type { VocabCard } from "@/types/srs";

// Keep the dictionary entry stable for scheduling, duplicate checks and audio.
// For two-way prepositions the verb or expression determines the case.
const accusative = new Set([
  "sich freuen auf",
  "sich interessieren für",
  "sich erinnern an",
  "sich ärgern über",
  "sich bewerben um",
  "sich entscheiden für",
  "sich kümmern um",
  "berichten über",
  "sich beschweren über",
  "sich gewöhnen an",
  "sich verlassen auf",
  "sich bemühen um",
  "sich vorbereiten auf",
  "sich konzentrieren auf",
  "sich auswirken auf",
  "verfügen über",
  "rücksicht nehmen auf",
  "einfluss nehmen auf",
  "bezug nehmen auf",
  "verantwortung übernehmen für",
  "wert legen auf",
  "im hinblick auf",
  "in bezug auf",
  "achten auf",
  "warten auf",
]);
const dative = new Set([
  "teilnehmen an",
  "abhängen von",
  "sich erkundigen nach",
  "bestehen aus",
  "im gegensatz zu",
  "beitragen zu",
  "führen zu",
  "sich ergeben aus",
  "sich auseinandersetzen mit",
  "stellung nehmen zu",
  "einen beitrag leisten zu",
  "kritik üben an",
  "im vergleich zu",
  "im rahmen von",
]);
// Common complements for headwords that omit the preposition.
const complements = new Map([
  ["warten", "auf + Akk."],
  ["achten", "auf + Akk."],
  ["sich anmelden", "für + Akk."],
  ["sich treffen", "mit + Dat."],
  ["einladen", "zu + Dat."],
  ["anfangen", "mit + Dat."],
  ["aufhören", "mit + Dat."],
  ["sich entschuldigen", "bei + Dat. · für + Akk."],
  ["danken", "für + Akk."],
  ["gratulieren", "zu + Dat."],
  ["überzeugen", "von + Dat."],
  ["vergleichen", "mit + Dat."],
  ["übersetzen", "aus + Dat. · in + Akk."],
  ["verschieben", "auf + Akk."],
  ["ausreichen", "für + Akk."],
  ["sich sorgen machen", "um + Akk."],
  ["es kommt darauf an", "ankommen auf + Akk."],
  ["auf kritik stoßen", "stoßen auf + Akk."],
  ["einen antrag stellen", "auf + Akk."],
  ["unter druck stehen", "unter + Dat."],
  ["unter druck setzen", "unter + Akk."],
  ["dabei ist zu beachten, dass", "auch: achten auf + Akk."],
]);
export function caseHint(card: VocabCard) {
  if (card.partOfSpeech !== "verb" && card.partOfSpeech !== "phrase") return "";
  const term = card.german.trim().toLowerCase();
  if (accusative.has(term)) return "+ Akk.";
  if (dative.has(term)) return "+ Dat.";
  return card.caseHint ?? complements.get(term) ?? "";
}
