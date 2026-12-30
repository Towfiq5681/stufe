import { vocabThemes, type ThemeFilter, type VocabCard } from "@/types/srs";

export function matchesTheme(card: VocabCard, theme: ThemeFilter) {
  if (theme === "All") return true;
  return card.isCustom ? theme === "Custom" : card.theme === theme;
}

export default function VocabThemeFilter({
  value,
  onChange,
  custom,
}: {
  value: ThemeFilter;
  onChange: (theme: ThemeFilter) => void;
  custom: boolean;
}) {
  return (
    <label className="pack-filter">
      <span className="sr-only">Theme</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as ThemeFilter)}
      >
        <option value="All">Theme</option>
        {vocabThemes.map((theme) => (
          <option key={theme}>{theme}</option>
        ))}
        {(custom || value === "Custom") && (
          <option value="Custom">Custom &amp; AI cards</option>
        )}
      </select>
    </label>
  );
}
