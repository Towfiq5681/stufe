import { a1 } from "./a1";
import { a2 } from "./a2";
import { b1 } from "./b1";
import { b2 } from "./b2";
import type { Lesson } from "./types";

export const lessons: Lesson[] = [...a1, ...a2, ...b1, ...b2];
export const course = lessons.map(({ id, level, order, title, subtitle, estimatedMinutes }) =>
  ({ id, level, order, title, subtitle, estimatedMinutes })
);
