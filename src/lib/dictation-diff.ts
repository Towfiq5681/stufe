export type DiffWord = {
  kind: "exact" | "near" | "wrong" | "missing" | "extra";
  expected: string;
  typed: string;
};
function words(text: string) {
  return (
    text.normalize("NFC").match(/\d{1,2}[:.]\d{2}|[\p{L}\p{M}\d]+/gu) ?? []
  );
}
function fold(word: string) {
  return word
    .toLocaleLowerCase("de")
    .replace(/ä|ae/g, "a")
    .replace(/ö|oe/g, "o")
    .replace(/ü|ue/g, "u")
    .replaceAll("ß", "ss");
}
// Weighted edit distance in half-word units. Trace gaps so one missed
// word does not turn the entire remainder of a line into substitutions.
export function dictationDiff(german: string, answer: string) {
  const target = words(german),
    typed = words(answer);
  const costs = Array.from({ length: target.length + 1 }, (_, i) =>
    Array.from({ length: typed.length + 1 }, (_, j) => 2 * (i + j)),
  );
  const expectedFold = target.map(fold),
    typedFold = typed.map(fold);
  const penalty = (i: number, j: number) =>
    target[i] === typed[j] ? 0 : expectedFold[i] === typedFold[j] ? 1 : 2;
  for (let i = 1; i <= target.length; i++)
    for (let j = 1; j <= typed.length; j++) {
      costs[i][j] = Math.min(
        costs[i - 1][j] + 2,
        costs[i][j - 1] + 2,
        costs[i - 1][j - 1] + penalty(i - 1, j - 1),
      );
    }
  let i = target.length,
    j = typed.length;
  const accuracy = Math.max(
    0,
    Math.floor((100 * (2 * i - costs[i][j])) / Math.max(1, 2 * i)),
  );
  const tokens: DiffWord[] = [];
  while (i || j) {
    if (i && j && costs[i][j] === costs[i - 1][j - 1] + penalty(i - 1, j - 1)) {
      const kind = (["exact", "near", "wrong"] as const)[penalty(i - 1, j - 1)];
      tokens.push({ kind, expected: target[--i], typed: typed[--j] });
    } else if (i && costs[i][j] === costs[i - 1][j] + 2)
      tokens.push({ kind: "missing", expected: target[--i], typed: "" });
    else tokens.push({ kind: "extra", expected: "", typed: typed[--j] });
  }
  return { accuracy, tokens: tokens.reverse() };
}
