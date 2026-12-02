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
import "@/styles/globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const notoArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  display: "swap",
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
  const description = t("description");
  const ogLocale =
    locale === "fa-AF" ? "fa_AF" : locale === "ps" ? "ps" : "en_US";

  return {
    metadataBase: new URL(base),
    title: {
      default: title,
      template: `%s | ${title}`,
    },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(
        locales.map((code) => [code, `/${code}`]),
      ),
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: title,
      locale: ogLocale,
      type: "website",
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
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
  const dir = isRtl(locale) ? "rtl" : "ltr";
  const t = await getTranslations({ locale, namespace: "nav" });
  const siteT = await getTranslations({ locale, namespace: "site" });

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${bebas.variable} ${manrope.variable} ${notoArabic.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          <SmoothScrollProvider>
            <JsonLd locale={locale} description={siteT("description")} />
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
