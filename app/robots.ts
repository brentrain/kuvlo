import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/account",
        "/admin",
        "/api",
        "/auth",
        "/billing",
        "/clients",
        "/company",
        "/dashboard",
        "/invoices",
        "/jobs",
        "/pay",
        "/test-db",
      ],
    },
    sitemap: "https://kuvlo.io/sitemap.xml",
    host: "https://kuvlo.io",
  };
}
