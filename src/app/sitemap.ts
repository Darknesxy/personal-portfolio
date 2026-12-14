import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://aaravsharma.dev",
      lastModified: "2026-12-15",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
