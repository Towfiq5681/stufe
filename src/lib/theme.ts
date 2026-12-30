export type Theme = "light" | "dark";
export const themeKey = "stufe-theme";
const colors = { light: "#F7F5F0", dark: "#121316" };

// Runs before the body is parsed, including when storage is blocked.
export const themeInit = `(() => {
  let theme;
  try { theme = localStorage.getItem("${themeKey}") } catch {}
  if (theme !== "dark") theme = "light";
  document.documentElement.dataset.theme = theme;
  const meta = document.createElement("meta");
  meta.name = "theme-color";
  document.head.append(meta);
  meta.content = ${JSON.stringify(colors)}[theme];
})();`;

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const manifest = document.querySelector<HTMLLinkElement>(
    'link[rel="manifest"]',
  );
  const path = theme === "dark" ? "/dark.webmanifest" : "/manifest.webmanifest";
  if (manifest && manifest.getAttribute("href") !== path) manifest.href = path;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", colors[theme]);
}
