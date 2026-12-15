import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://puia.me",
      lastModified: "2026-10-02",
      changeFrequency: "monthly",
      priority: 1,
      images: ["https://puia.me/opengraph-image.jpg"],
    },
  ];
}
