import type { Metadata } from "next";
import { getSiteUrl, site } from "@/content/site";
import { locales } from "@/i18n/routing";

/** Build locale-aware canonical + hreflang for a path like "" or "/trainers". */
export function localeAlternates(
  locale: string,
  path: string = "",
): NonNullable<Metadata["alternates"]> {
  const normalized =
    !path || path === "/"
      ? ""
      : path.startsWith("/")
        ? path
        : `/${path}`;

  return {
    canonical: `/${locale}${normalized}`,
    languages: {
      ...Object.fromEntries(
        locales.map((code) => [code, `/${code}${normalized}`]),
      ),
      "x-default": `/en${normalized}`,
    },
  };
}

export function pageOpenGraph(
  locale: string,
  path: string,
  title: string,
  description: string,
): NonNullable<Metadata["openGraph"]> {
  const normalized =
    !path || path === "/"
      ? ""
      : path.startsWith("/")
        ? path
        : `/${path}`;
  const ogLocale =
    locale === "fa-AF" ? "fa_AF" : locale === "ps" ? "ps" : "en_US";

  return {
    title,
    description,
    url: `/${locale}${normalized}`,
    siteName: site.name,
    locale: ogLocale,
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: site.isDemo
          ? `${site.name} — Radefy Systems website demo`
          : site.name,
      },
    ],
  };
}

export function absoluteUrl(locale: string, path: string = ""): string {
  const base = getSiteUrl();
  const normalized =
    !path || path === "/"
      ? ""
      : path.startsWith("/")
        ? path
        : `/${path}`;
  return `${base}/${locale}${normalized}`;
}
