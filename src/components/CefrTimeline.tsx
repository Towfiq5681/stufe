import { CircleCheck, Clock3, TrendingUp } from "lucide-react";
import { getPaceStatus, stages } from "@/lib/curriculum-plan";
import type { CEFRLevel } from "@/types/learning";

export default function CefrTimeline({
  day,
  finished,
  pace,
  projected,
}: {
  day: number;
  finished: number;
  pace: ReturnType<typeof getPaceStatus>;
  projected: CEFRLevel;
}) {
  // The start of today's interval is the number of sessions due.
  const position = ((day - 1) / 300) * 100;
  const status = pace === "On track" ? "On pace" : pace;
  const earned = (finished / 300) * 100;
  const Icon =
    pace === "Behind" ? Clock3 : pace === "Ahead" ? TrendingUp : CircleCheck;
  return (
    <section className="panel railway slim-rail" aria-label="CEFR progress">
      <div className="track" data-started={day > 0}>
        <div
          className="earned"
          style={{ transform: "scaleX(" + earned / 100 + ")" }}
        />
        {stages.map(({ end }) => (
          <div
            key={end}
            className="station"
            style={{ right: 100 - (end / 300) * 100 + "%" }}
          />
        ))}
        {day > 0 && (
          <>
            <button
              type="button"
              className="calendar-marker"
              aria-label={"Day " + day + " calendar pace"}
              aria-describedby="calendar-tip"
              style={{ left: position + "%" }}
              onClick={(e) => e.currentTarget.focus()}
              onKeyDown={(e) => {
                if (e.key === "Escape") e.currentTarget.blur();
              }}
            />
            <span
              id="calendar-tip"
              role="tooltip"
              style={{
                left: "clamp(5.5rem, " + position + "%, 100% - 5.5rem)",
              }}
            >
              Day {day} · {status}
            </span>
            <span
              className="calendar-label"
              style={{ left: "clamp(4ch, " + position + "%, 100% - 4ch)" }}
            >
              Day {day}
            </span>
          </>
        )}
      </div>
      <div className="grid grid-cols-[2fr_2fr_3fr_3fr] stages">
        {stages.map(({ level, start, end }) => (
          <div key={level} data-active={day >= start && day <= end}>
            <strong>{level}</strong>
            <span>
              <i>Days </i>
              {start}–{end}
            </span>
          </div>
        ))}
      </div>
      <details>
        <summary>
          CEFR transit rail · <span className="rail-value">{earned.toFixed(1)}%</span>{" "}
          complete
        </summary>
        {pace && (
          <div className={pace === "Behind" ? "badge Behind" : "badge"}>
            <Icon size={15} />
            {pace}
          </div>
        )}
        <div className="rail-legend">
          <span>Earned progress</span>
          <span>Calendar pace</span>
        </div>
        <div className="rail-summary flex justify-between flex-wrap gap-2">
          <div className="percent" aria-live="polite">
            <span className="rail-value">{earned.toFixed(1)}%</span> complete
          </div>
          <div>
            Day <span>300</span> estimate <b>{projected}</b>
          </div>
        </div>
      </details>
    </section>
  );
}
