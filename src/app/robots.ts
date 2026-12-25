import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/site-metadata";

export default function robots(): MetadataRoute.Robots {
  const sitemap = canonicalUrl("/sitemap.xml");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/projects-showcase-preview"],
    },
    ...(sitemap ? { sitemap } : {}),
  };
}
