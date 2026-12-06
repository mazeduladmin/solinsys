import type { MetadataRoute } from "next";
import { site } from "@/lib/data/site";

/**
 * Fixed build timestamp — module scope, evaluated once when the module loads.
 * Never read the clock inside a render path (Cache Components forbids it
 * during prerender).
 */
const lastModified = new Date("2026-12-05T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${site.url}/terms-of-service`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
