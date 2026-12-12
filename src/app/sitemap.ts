import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://abhishekportfolio.vercel.app",
      lastModified: new Date("2026-12-12"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
