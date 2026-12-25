const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

function parseSiteUrl(value: string | undefined): URL | undefined {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url : undefined;
  } catch {
    return undefined;
  }
}

export const siteBaseUrl = parseSiteUrl(configuredSiteUrl);

export function canonicalUrl(path: string): string | undefined {
  return siteBaseUrl ? new URL(path, siteBaseUrl).toString() : undefined;
}
