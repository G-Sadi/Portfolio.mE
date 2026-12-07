import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioData.site.url.replace(/\/$/, "");

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
