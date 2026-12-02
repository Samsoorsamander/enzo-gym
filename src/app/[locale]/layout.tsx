import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Bebas_Neue, Manrope, Noto_Naskh_Arabic } from "next/font/google";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl, site } from "@/content/site";
import { isRtl, locales, routing } from "@/i18n/routing";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import "@/styles/globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const manrope = Manrope({
  subsets: ["latin"],
  // 500 unused in the design system — keep 400/600/700 only.
  weight: ["400", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

// Variable axis covers 400/600/700 in one file instead of multiple static cuts.
const notoArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: "variable",
  variable: "--font-noto-arabic",
  display: "swap",
  preload: false,
  adjustFontFallback: true,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  const base = getSiteUrl();
  const title = t("name");
  const description = site.isDemo ? t("demoNotice") : t("description");

  return {
    metadataBase: new URL(base),
    title: {
      default: title,
      template: `%s | ${title}`,
    },
    description,
    alternates: localeAlternates(locale),
    openGraph: pageOpenGraph(locale, "", title, description),
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const rtl = isRtl(locale);
  const dir = rtl ? "rtl" : "ltr";
  const t = await getTranslations({ locale, namespace: "nav" });
  const siteT = await getTranslations({ locale, namespace: "site" });
  // Bebas stays global for the Latin "ENZO GYM" mark; Arabic font only on RTL locales.
  const fontClass = rtl
    ? `${bebas.variable} ${manrope.variable} ${notoArabic.variable}`
    : `${bebas.variable} ${manrope.variable}`;

  return (
    <html lang={locale} dir={dir} className={fontClass}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <SmoothScrollProvider>
            <JsonLd
              locale={locale}
              description={
                site.isDemo ? siteT("demoNotice") : siteT("description")
              }
            />
            <a href="#main" className="skip-link">
              {t("skipToContent")}
            </a>
            {site.isDemo ? (
              <div className="demo-banner" role="note">
                {siteT("demoBadge")}
              </div>
            ) : null}
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
