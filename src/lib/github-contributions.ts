export interface ContributionDay {
  contributionCount: number;
  date: string;
  weekday: number;
  contributionLevel: string;
  color: string;
}

export interface ContributionWeek {
  firstDay: string;
  contributionDays: ContributionDay[];
}

export interface GitHubContributions {
  login: string;
  from: string;
  to: string;
  totalContributions: number;
  colors: string[];
  weeks: ContributionWeek[];
  currentStreak: number;
  longestStreak: number;
}

function calendarDayIndex(date: string): number {
  const [year, month, day] = date.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

export function calculateContributionStreaks(
  days: readonly Pick<ContributionDay, "date" | "contributionCount">[],
  asOfDate: string,
): Pick<GitHubContributions, "currentStreak" | "longestStreak"> {
  const activeDays = new Set(
    days
      .filter((day) => day.contributionCount > 0)
      .map((day) => calendarDayIndex(day.date)),
  );

  let currentStreak = 0;
  let currentDay = calendarDayIndex(asOfDate);
  if (!activeDays.has(currentDay)) currentDay -= 1;
  while (activeDays.has(currentDay)) {
    currentStreak += 1;
    currentDay -= 1;
  }

  const orderedActiveDays = [...activeDays].sort((a, b) => a - b);
  let longestStreak = 0;
  let runningStreak = 0;
  let previousDay: number | undefined;

  for (const day of orderedActiveDays) {
    runningStreak = previousDay === day - 1 ? runningStreak + 1 : 1;
    longestStreak = Math.max(longestStreak, runningStreak);
    previousDay = day;
  }

  return { currentStreak, longestStreak };
}
