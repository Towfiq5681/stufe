import type { CallTurn, LiveReport } from "./ai-schema";

export function missionPassed(report: LiveReport) {
  return (
    report.overallScore >= 60 &&
    report.objectivesCompleted.filter((o) => o.met).length >= 2
  );
}

// Prefer the latest 40 turns, reserving two learner turns. Share the character budget across long lines
// so a single monologue cannot crowd out every other speaker.
export function reportTurns(
  lines: { speaker: "You" | "Coach"; text: string }[],
): CallTurn[] {
  const spoken = lines.filter((l) => l.text.trim());
  const turns = spoken.slice(-40);
  const missing = 2 - turns.filter((t) => t.speaker === "You").length;
  if (missing > 0) {
    const earlier = spoken
      .slice(0, -40)
      .filter((t) => t.speaker === "You")
      .slice(-missing);
    for (const turn of earlier.reverse()) {
      turns.splice(
        turns.findIndex((t) => t.speaker === "Coach"),
        1,
      );
      turns.unshift(turn);
    }
  }
  let remaining = 6000;
  const cut = new Map<number, number>();
  const shortFirst = turns
    .map((t, i) => ({ i, length: t.text.trim().length }))
    .sort((a, b) => a.length - b.length);
  shortFirst.forEach(({ i, length }, n) => {
    const budget = Math.min(length, Math.floor(remaining / (turns.length - n)));
    cut.set(i, budget);
    remaining -= budget;
  });
  return turns.map((t, i) => ({
    role: t.speaker === "You" ? "user" : "assistant",
    text: t.text.trim().slice(0, cut.get(i)).trim(),
  }));
}
