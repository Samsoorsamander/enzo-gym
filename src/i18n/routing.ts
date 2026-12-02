import { defineRouting } from "next-intl/routing";

export const locales = ["en", "ps", "fa-AF"] as const;
export type Locale = (typeof locales)[number];

export const rtlLocales: Locale[] = ["ps", "fa-AF"];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
});

export function isRtl(locale: string): boolean {
  return rtlLocales.includes(locale as Locale);
}
