import { getSiteUrl, site } from "@/content/site";

export function JsonLd({
  locale,
  description,
}: {
  locale: string;
  description: string;
}) {
  const url = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: site.name,
        url: `${url}/${locale}`,
        description,
        inLanguage: locale,
      },
      {
        "@type": "Organization",
        name: site.name,
        url: `${url}/${locale}`,
        description,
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
