import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    {
      url: "https://kuvlo.io",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const solutions = [
    "handyman-business-software",
    "cleaning-business-software",
    "mobile-service-business-software",
  ].map((slug) => ({
    url: `https://kuvlo.io/solutions/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...pages, ...solutions];
}
