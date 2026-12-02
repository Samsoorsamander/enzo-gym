import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/content/site";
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
  const base = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of paths) {
      const languages = Object.fromEntries(
        locales.map((code) => [code, `${base}/${code}${path}`]),
      ) as Record<string, string>;
      languages["x-default"] = `${base}/en${path}`;

      entries.push({
        url: `${base}/${locale}${path}`,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
