"use client";
import { springStagger } from "@/lib/motion";
import AnimatedNumber from "./AnimatedNumber";
import { StudyLink as Link } from "./OfflineSupport";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { UserProgress } from "@/types/learning";
import { studyDays, studyStats } from "@/lib/study-analytics";
import "./study-analytics.css";

function Heatmap({ days }: { days: ReturnType<typeof studyDays> }) {
  const [selected, select] = useState(89);
  const [hover, setHover] = useState<number>();
  const activeDays = days.filter((d) => d.intensity).length;
  const current = days[hover ?? selected];
  return (
    <section className="panel activity">
      <header>
        <h2>Last 90 days</h2>
        <span className="num">
          {activeDays} active {activeDays === 1 ? "day" : "days"}
        </span>
      </header>
      <div
        className="heat-grid"
        role="group"
        aria-label="Daily activity, oldest first. Use arrow keys to explore."
        onMouseLeave={() => setHover(undefined)}
      >
        {days.map((d, i) => (
          <button
            key={d.date}
            data-heat={d.intensity}
            aria-label={d.date + " · " + d.summary}
            tabIndex={i === selected ? 0 : -1}
            aria-pressed={current === d}
            onMouseEnter={() => setHover(i)}
            onClick={() => select(i)}
            onFocus={() => {
              setHover(undefined);
              select(i);
            }}
            onKeyDown={(e) => {
              const columns = getComputedStyle(
                e.currentTarget.parentElement!,
              ).gridTemplateColumns.split(" ").length;
              const delta: Record<string, number> = {
                ArrowLeft: -1,
                ArrowRight: 1,
                ArrowUp: -columns,
                ArrowDown: columns,
                Home: -i,
                End: 89 - i,
              };
              if (Object.hasOwn(delta, e.key)) {
                e.preventDefault();
                (
                  e.currentTarget.parentElement?.children[i + delta[e.key]] as
                    HTMLButtonElement | undefined
                )?.focus();
              }
            }}
          />
        ))}
      </div>
      <div className="heat-key">
        <time>{days[0].date}</time>
        <div>
          Less{" "}
          {[0, 1, 2, 3, 4].map((k) => (
            <i key={k} data-heat={k} />
          ))}{" "}
          More
        </div>
        <span>Today</span>
      </div>
      <div role="tooltip" className="day-detail">
        <time className="num" dateTime={current.date}>
          {current.date}
        </time>{" "}
        {current.summary}
      </div>
    </section>
  );
}
export default function StudyAnalytics({
  progress,
  today,
}: {
  progress: UserProgress;
  today: string;
}) {
  const { score, pillars, weakest } = studyStats(progress);
  return (
    <div className="study-analytics">
      <div className="analytics-overview">
        <section className="panel readiness">
          <h2>B2 exam readiness</h2>
          <strong className="num"><AnimatedNumber value={score} />%</strong>
          <Link
            href={score === 100 ? "/practice?tab=exams&level=B2" : weakest.href}
          >
            {score === 100
              ? "Retake the B2 mock exam"
              : "Next · " + weakest.action}
            <ArrowRight aria-hidden size={16} />
          </Link>
          <details>
            <summary>How it’s calculated</summary>
            <p>
              Each bar contributes its listed weight × progress toward its goal,
              capped at 100%. Full readiness requires all six goals. This is a
              study guide, not a prediction of your exam result.
            </p>
            <p>
              Mastery starts at a 21-day review interval. The 140-rep practice
              goal matches the size of the built-in gym. Dictation counts start
              with this update.
            </p>
          </details>
        </section>
        <Heatmap days={studyDays(progress, today)} />
      </div>
      <section className="panel skills">
        <h2>Skill breakdown</h2>
        <div>
          {pillars.map((x, index) => (
            <div key={x.name} className="skill">
              <header>
                <h3>{x.name}</h3>
                <span className="num">
                  {x.value.toLocaleString("en-US")} /{" "}
                  {x.goal.toLocaleString("en-US")}
                </span>
              </header>
              <div className="skill-track" aria-hidden>
                <div style={{ animationDelay: springStagger(index)+"ms", transform: "scaleX(" + x.ratio + ")" }} />
              </div>
              <footer>
                <span>{x.detail}</span>
                <span>{x.weight}% weight</span>
              </footer>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
