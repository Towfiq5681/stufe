"use client";
import type { VocabCard } from "@/types/srs";
export function spokenTerm(card: VocabCard) {
  return [card.gender, card.german].filter(Boolean).join(" ");
}
export function canSpeak() {
  return (
    typeof window !== "undefined" &&
    !!window.speechSynthesis &&
    typeof window.SpeechSynthesisUtterance === "function"
  );
}
export function speakGerman(text: string) {
  speakReply(text, "de");
}
export function speakReply(text: string, language: "de" | "en", rate = 0.95) {
  if (!canSpeak() || !text.trim()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text.trim());
  const voices = synth.getVoices();
  const locale = language === "de" ? "de-DE" : "en-US";
  const voice =
    voices.find(
      (v) => v.lang.replace("_", "-").toLowerCase() === locale.toLowerCase(),
    ) ?? voices.find((v) => v.lang.toLowerCase().split(/[-_]/)[0] === language);
  if (voice) utterance.voice = voice;
  utterance.lang = locale;
  utterance.rate = rate;
  synth.speak(utterance);
  return utterance;
}
