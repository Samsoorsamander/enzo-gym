import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";

const paths = [
  "",
  "/about",
  "/facilities",
  "/programs",
  "/trainers",
  "/membership",
  "/gallery",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://enzo-gym.example";
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of paths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
      });
    }
  }

  return entries;
}
