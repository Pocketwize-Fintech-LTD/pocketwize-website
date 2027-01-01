import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/privacy", "/terms", "/security"].map((path) => ({
    url: `https://getpocketwize.com${path}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));
  return [
    {
      url: "https://getpocketwize.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["/product", "/why-pocketwize", "/trust", "/contact", "/pro"].map((path) => ({
      url: `https://getpocketwize.com${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...pages,
  ];
}
