import type { MetadataRoute } from "next";
import { jackets } from "@/data/jackets";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...["/contact", "/faq", "/delivery-and-returns", "/privacy", "/terms"].map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...jackets.map((j) => ({
      url: `${SITE_URL}/jackets/${j.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${SITE_URL}${j.shots[0].src.src}`],
    })),
  ];
}
