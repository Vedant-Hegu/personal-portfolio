"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import type { ContributionDay, GitHubContributions } from "@/lib/github-contributions";
import styles from "./github-activity.module.css";

const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const weekdayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];
const monthFormatter = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const dateFormatter = new Intl.DateTimeFormat("en", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const numberFormatter = new Intl.NumberFormat("en");
const contributionPalette = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"] as const;
const contributionLevelIndex: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T12:00:00Z`));
}

function countLabel(count: number) {
  return `${numberFormatter.format(count)} ${count === 1 ? "contribution" : "contributions"}`;
}

function getContributionAt(weeks: GitHubContributions["weeks"], weekIndex: number, weekday: number) {
  return weeks[weekIndex]?.contributionDays.find((day) => day.weekday === weekday);
}

function getIntensityLevel(day: ContributionDay) {
  // GitHub's quartile level is derived from the daily count; enforce zero as the dark base level.
  if (day.contributionCount <= 0) return 0;
  return contributionLevelIndex[day.contributionLevel] ?? Math.min(4, Math.max(1, day.contributionCount));
}

export default function GitHubActivity() {
  const [data, setData] = useState<GitHubContributions | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{
    day: ContributionDay;
    left: number;
    top: number;
    below: boolean;
    index: number;
  } | null>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const dayButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("/api/github-contributions", { signal: controller.signal });
        const payload = (await response.json()) as GitHubContributions | { error?: string };
        if (!response.ok || !("weeks" in payload) || !Array.isArray(payload.weeks)) {
          throw new Error("error" in payload && payload.error
            ? payload.error
            : "GitHub contributions could not be loaded.");
        }
        setData(payload);
      } catch (cause) {
        if (controller.signal.aborted) return;
        setError(cause instanceof Error ? cause.message : "GitHub contributions could not be loaded.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadContributions();
    return () => controller.abort();
  }, [attempt]);

  const monthLabels = useMemo(
    () => data?.weeks.map((week, weekIndex) => {
      const firstOfMonth = week.contributionDays.find((day) => day.date.slice(-2) === "01");
      const firstDay = week.contributionDays[0];
      const labelDay = firstOfMonth ?? (weekIndex === 0 ? firstDay : undefined);
      return labelDay ? monthFormatter.format(new Date(`${labelDay.date}T12:00:00Z`)) : "";
    }) ?? [],
    [data],
  );

  const firstDayIndex = useMemo(() => {
    const weeks = data?.weeks ?? [];
    for (let weekIndex = 0; weekIndex < weeks.length; weekIndex += 1) {
      const firstDay = weeks[weekIndex].contributionDays[0];
      if (firstDay) return weekIndex * 7 + firstDay.weekday;
    }
    return 0;
  }, [data]);

  function positionTooltip(day: ContributionDay, index: number, element: HTMLButtonElement) {
    const root = calendarRef.current;
    if (!root) return;
    const targetRect = element.getBoundingClientRect();
    const rootRect = root.getBoundingClientRect();
    const tooltipHalfWidth = 94;
    const left = Math.max(
      tooltipHalfWidth,
      Math.min(targetRect.left + targetRect.width / 2 - rootRect.left, rootRect.width - tooltipHalfWidth),
    );
    const top = targetRect.top - rootRect.top;
    setTooltip({ day, index, left, top, below: top < 38 });
  }

  function moveGridFocus(event: KeyboardEvent<HTMLButtonElement>, weekIndex: number, weekday: number) {
    const lastWeek = (data?.weeks.length ?? 1) - 1;
    let nextWeek = weekIndex;
    let nextWeekday = weekday;

    if (event.key === "ArrowLeft") nextWeek -= 1;
    else if (event.key === "ArrowRight") nextWeek += 1;
    else if (event.key === "ArrowUp") nextWeekday -= 1;
    else if (event.key === "ArrowDown") nextWeekday += 1;
    else if (event.key === "Home") nextWeek = 0;
    else if (event.key === "End") nextWeek = lastWeek;
    else return;

    event.preventDefault();
    if (nextWeek < 0 || nextWeek > lastWeek || nextWeekday < 0 || nextWeekday > 6) return;
    const nextIndex = nextWeek * 7 + nextWeekday;
    dayButtonRefs.current[nextIndex]?.focus();
  }

  return (
    <section className={styles.section} aria-labelledby="github-activity-heading">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>03 / GitHub activity</p>
          <h2 id="github-activity-heading">A year, in contributions.</h2>
          <p className={styles.intro}>Daily activity from <span>@Vedant-Hegu</span>, directly from GitHub.</p>
        </div>
        <a className={styles.profileLink} href="https://github.com/Vedant-Hegu" target="_blank" rel="noreferrer">
          View GitHub profile <span aria-hidden="true">↗</span>
        </a>
      </div>

      {loading ? (
        <div className={styles.state} role="status">Loading contribution activity…</div>
      ) : error ? (
        <div className={styles.state} role="alert">
          <span>{error}</span>
          <button type="button" className={styles.retryButton} onClick={() => setAttempt((value) => value + 1)}>
            Try again
          </button>
        </div>
      ) : data ? (
        <div className={styles.calendarCard} ref={calendarRef}>
          <div className={styles.summary}>
            <div className={styles.total}>
              <p>Contributions in the last year</p>
              <strong>{numberFormatter.format(data.totalContributions)}</strong>
              <span>{formatDate(data.from)} — {formatDate(data.to)}</span>
            </div>
            <div className={styles.streaks} aria-label="Contribution streaks">
              <div>
                <span>Current streak</span>
                <strong>{data.currentStreak} {data.currentStreak === 1 ? "day" : "days"}</strong>
              </div>
              <div>
                <span>Longest streak · past year</span>
                <strong>{data.longestStreak} {data.longestStreak === 1 ? "day" : "days"}</strong>
              </div>
            </div>
          </div>

          {data.totalContributions === 0 && (
            <p className={styles.emptyNote}>No contributions recorded in this period.</p>
          )}

          {data.weeks.length > 0 ? (
            <div className={styles.calendarScroller} role="region" aria-label="Scrollable contribution calendar">
              <div
                className={styles.calendarContent}
                style={{ "--week-count": data.weeks.length } as CSSProperties}
              >
                <div className={styles.monthRow} aria-hidden="true">
                  <span />
                  {monthLabels.map((month, weekIndex) => (
                    <span className={styles.monthLabel} key={`${weekIndex}-${month}`}>
                      {month}
                    </span>
                  ))}
                </div>

                <div
                  className={styles.heatmap}
                  role="grid"
                  aria-label={`Daily GitHub contributions for @${data.login}, ${data.from} to ${data.to}`}
                  aria-rowcount={7}
                  aria-colcount={data.weeks.length}
                >
                  {weekdayNames.map((weekdayName, weekday) => (
                    <div className={styles.weekdayRow} role="row" aria-label={weekdayName} key={weekdayName}>
                      <span className={styles.weekdayLabel} aria-hidden="true">{weekdayLabels[weekday]}</span>
                      {data.weeks.map((week, weekIndex) => {
                        const day = getContributionAt(data.weeks, weekIndex, weekday);
                        const dayIndex = weekIndex * 7 + weekday;
                        if (!day) {
                          return <span className={styles.emptyCell} role="gridcell" aria-disabled="true" key={week.firstDay} />;
                        }
                        const isTooltipActive = tooltip?.index === dayIndex;
                        const currentTabStop = focusedIndex ?? firstDayIndex;
                        const label = `${countLabel(day.contributionCount)} on ${formatDate(day.date)}`;
                        const intensityLevel = getIntensityLevel(day);

                        return (
                          <button
                            className={styles.day}
                            type="button"
                            role="gridcell"
                            key={day.date}
                            ref={(element) => { dayButtonRefs.current[dayIndex] = element; }}
                            tabIndex={currentTabStop === dayIndex ? 0 : -1}
                            aria-label={label}
                            aria-describedby={isTooltipActive ? "github-contribution-tooltip" : undefined}
                            data-level={intensityLevel}
                            onMouseEnter={(event) => positionTooltip(day, dayIndex, event.currentTarget)}
                            onMouseLeave={(event) => {
                              if (document.activeElement !== event.currentTarget) setTooltip(null);
                            }}
                            onFocus={(event) => {
                              setFocusedIndex(dayIndex);
                              positionTooltip(day, dayIndex, event.currentTarget);
                            }}
                            onBlur={(event) => {
                              setFocusedIndex(null);
                              if (!event.currentTarget.matches(":hover")) setTooltip(null);
                            }}
                            onKeyDown={(event) => moveGridFocus(event, weekIndex, weekday)}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className={styles.legend} role="group" aria-label="Contribution intensity, less to more">
                  <span>Less</span>
                  <div className={styles.legendColors}>
                    {contributionPalette.map((color, index) => (
                      <span
                        key={color}
                        className={styles.legendCell}
                        data-level={index}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span>More</span>
                </div>
              </div>
            </div>
          ) : (
            <p className={styles.emptyNote}>Contribution calendar data is not available.</p>
          )}

          {tooltip && (
            <div
              className={`${styles.tooltip} ${tooltip.below ? styles.tooltipBelow : ""}`}
              id="github-contribution-tooltip"
              role="tooltip"
              style={{ left: tooltip.left, top: tooltip.top }}
            >
              <strong>{countLabel(tooltip.day.contributionCount)}</strong>
              <span>{formatDate(tooltip.day.date)}</span>
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
}
