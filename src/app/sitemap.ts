import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1, changeFrequency: "monthly" as const },
    {
      path: "/projects/bipedal-walker-rl",
      priority: 0.8,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/projects/axi4-lite-soc-explorer",
      priority: 0.8,
      changeFrequency: "yearly" as const,
    },
  ];

  return routes.flatMap((route) => {
    const url = canonicalUrl(route.path);
    return url
      ? [{ url, changeFrequency: route.changeFrequency, priority: route.priority }]
      : [];
  });
}
