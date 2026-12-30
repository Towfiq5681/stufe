let pending = 0;
export const isThinking = () => pending > 0;
export function onThinkingChange(listener: () => void) {
  window.addEventListener("stufe-thinking", listener);
  return () => window.removeEventListener("stufe-thinking", listener);
}
export async function withThinking<T>(request: () => Promise<T>) {
  pending++;
  window.dispatchEvent(new Event("stufe-thinking"));
  try {
    return await request();
  } finally {
    pending--;
    window.dispatchEvent(new Event("stufe-thinking"));
  }
}
export function celebrate() {
  window.dispatchEvent(new Event("stufe-celebrate"));
}
