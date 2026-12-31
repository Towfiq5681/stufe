const spring = (stiffness: number, damping: number, mass: number) =>
  ({ type: "spring", stiffness, damping, mass }) as const;

export const springBouncy = spring(460, 20, 0.75);
export const springPop = spring(520, 18, 0.7);
export const springSheet = spring(380, 26, 0.85);
// Keep numerical readouts and pointer tracking critically damped.
export const trackingSpring = spring(420, 38, 0.85);
export const fade = { duration: 0.12, ease: "easeOut" } as const;

export const springStagger = (index: number) => (index < 6 ? index * 35 : 0);

export const touchMotion = {
  whileTap: { scale: 0.96, transition: { duration: 0.075, ease: "easeOut" } },
  whileHover: { y: -2 },
  transition: springBouncy,
  "data-touch": "",
} as const;
export const popMotion = { ...touchMotion, transition: springPop };
