import { a1 } from "./a1";
import { a2 } from "./a2";
import { b1 } from "./b1";
import { b2 } from "./b2";

// Keep the original queue order for returning learners.
const cards = [...a1, ...a2, ...b1, ...b2];
export const vocabSeed = [
  ...cards.filter(card => !card.id.startsWith("core-")),
  ...cards.filter(card => card.id.startsWith("core-")),
];
