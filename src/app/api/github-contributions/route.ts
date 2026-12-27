import { unstable_cache } from "next/cache";
import {
  calculateContributionStreaks,
  type ContributionDay,
  type ContributionWeek,
  type GitHubContributions,
} from "@/lib/github-contributions";

const CACHE_SECONDS = 60 * 60;
const GITHUB_LOGIN = "Vedant-Hegu";
const GRAPHQL_ENDPOINT = "https://api.github.com/graphql";

export const dynamic = "force-dynamic";

const contributionQuery = `
  query ContributionCalendar($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          colors
          weeks {
            firstDay
            contributionDays {
              contributionCount
              date
              weekday
              contributionLevel
              color
            }
          }
        }
      }
    }
  }
`;

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          colors: string[];
          weeks: ContributionWeek[];
        };
      };
    } | null;
  };
  errors?: Array<{ message?: string; type?: string }>;
}

function errorResponse(message: string, status: number, retryAfter?: string) {
  return Response.json(
    { error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(retryAfter ? { "Retry-After": retryAfter } : {}),
      },
    },
  );
}

async function fetchContributionCalendar(): Promise<GitHubContributions> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not configured on the server.");

  const to = new Date();
  const from = new Date(to);
  const fromYear = to.getUTCFullYear() - 1;
  from.setUTCFullYear(fromYear, to.getUTCMonth(), 1);
  from.setUTCDate(
    Math.min(to.getUTCDate(), new Date(Date.UTC(fromYear, to.getUTCMonth() + 1, 0)).getUTCDate()),
  );

  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: contributionQuery,
      variables: {
        login: GITHUB_LOGIN,
        from: from.toISOString(),
        to: to.toISOString(),
      },
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("GitHub rejected the configured server token.");
    }
    if (response.status === 403 || response.status === 429) {
      throw new Error("GitHub rate limit reached. Please try again later.");
    }
    throw new Error("GitHub contributions could not be loaded right now.");
  }

  const payload = (await response.json()) as GitHubGraphQLResponse;
  if (payload.errors?.length) {
    const rateLimited = payload.errors.some((error) =>
      `${error.type ?? ""} ${error.message ?? ""}`.toLowerCase().includes("rate limit"),
    );
    throw new Error(
      rateLimited
        ? "GitHub rate limit reached. Please try again later."
        : "GitHub returned an error while loading contributions.",
    );
  }

  const user = payload.data?.user;
  const calendar = user?.contributionsCollection?.contributionCalendar;
  if (!user || !calendar || !Array.isArray(calendar.weeks)) {
    throw new Error("GitHub did not return a contribution calendar for this profile.");
  }

  const days: ContributionDay[] = calendar.weeks.flatMap((week) => week.contributionDays);
  const toDate = to.toISOString().slice(0, 10);
  const streaks = calculateContributionStreaks(days, toDate);
  return {
    login: GITHUB_LOGIN,
    from: from.toISOString().slice(0, 10),
    to: toDate,
    totalContributions: calendar.totalContributions,
    colors: calendar.colors,
    weeks: calendar.weeks,
    ...streaks,
  };
}

const getCachedContributionCalendar = unstable_cache(
  fetchContributionCalendar,
  ["github-contributions-v1", GITHUB_LOGIN, GRAPHQL_ENDPOINT, contributionQuery],
  { revalidate: CACHE_SECONDS },
);

export async function GET() {
  if (!process.env.GITHUB_TOKEN) {
    return errorResponse("GitHub activity is unavailable because GITHUB_TOKEN is not configured on the server.", 503);
  }

  try {
    const result = await getCachedContributionCalendar();
    return Response.json(result, {
      headers: {
        "Cache-Control": `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=86400`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    const rateLimited = message.toLowerCase().includes("rate limit");
    const rejectedToken = message.toLowerCase().includes("rejected");
    return errorResponse(
      rateLimited
        ? "GitHub rate limit reached. Please try again later."
        : timedOut
          ? "GitHub took too long to respond. Please try again."
          : rejectedToken
            ? "GitHub rejected the configured server token."
            : "GitHub contributions could not be reached. Please try again later.",
      rateLimited || timedOut ? 503 : 502,
      rateLimited ? "60" : timedOut ? "30" : undefined,
    );
  }
}
