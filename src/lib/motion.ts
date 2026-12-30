export const snappySpring = {
  type: "spring",
  stiffness: 520,
  damping: 36,
  mass: 0.8,
} as const;
export const gentleSpring = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 0.9,
} as const;
export const tactileTap = { scale: 0.97 };
export const fade = { duration: 0.12, ease: "easeOut" } as const;

export const irisSpring = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.85,
} as const;

export const touchPress = {
  scale: 0.968,
  transition: { type: "spring", stiffness: 650, damping: 35 },
} as const;

export const touchMotion = {
  whileTap: touchPress,
  transition: irisSpring,
  "data-touch": "",
} as const;

export const glassSpring = {...irisSpring,damping:28} as const;
