export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

const CACHE_SECONDS = 60 * 60;
const FIRST_PAGE = "https://api.github.com/users/Vedant-Hegu/repos?per_page=100&sort=updated";

function nextPage(linkHeader: string | null): string | null {
  if (!linkHeader) return null;
  const nextLink = linkHeader.split(",").find((link) => link.includes('rel="next"'));
  return nextLink?.match(/<([^>]+)>/)?.[1] ?? null;
}

export async function GET() {
  const repositories: GitHubRepository[] = [];
  let url: string | null = FIRST_PAGE;

  try {
    while (url) {
      const response: Response = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: CACHE_SECONDS },
      });

      if (!response.ok) {
        return Response.json(
          { error: `GitHub returned ${response.status}. Please try again later.` },
          { status: 502, headers: { "Cache-Control": "no-store" } },
        );
      }

      const page = (await response.json()) as GitHubRepository[];
      repositories.push(...page);
      url = page.length === 100 ? nextPage(response.headers.get("link")) : null;
    }

    return Response.json(repositories, {
      headers: { "Cache-Control": `s-maxage=${CACHE_SECONDS}, stale-while-revalidate=86400` },
    });
  } catch {
    return Response.json(
      { error: "Repositories could not be loaded right now. Please try again." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
