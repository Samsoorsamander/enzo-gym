import { getSiteUrl, site } from "@/content/site";

export function JsonLd({
  locale,
  description,
}: {
  locale: string;
  description: string;
}) {
  const url = getSiteUrl();
  const pageUrl = `${url}/${locale}`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: site.name,
        url: pageUrl,
        description,
        inLanguage: locale,
        ...(site.isDemo
          ? {
              creativeWorkStatus: "Demo",
              about: "Portfolio website demonstration for gym businesses",
            }
          : {}),
      },
      {
        "@type": "Organization",
        name: site.isDemo ? "Radefy Systems" : site.name,
        url: pageUrl,
        description: site.isDemo
          ? "Web development studio. ENZO GYM is a sample demo website — not a live gym business listing."
          : description,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
