import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { MembershipPreview } from "@/components/home/MembershipPreview";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.membership" });
  const title = t("title");
  const description = t("intro");
  return {
    title,
    description,
    alternates: localeAlternates(locale, "/membership"),
    openGraph: pageOpenGraph(locale, "/membership", title, description),
  };
}

export default async function MembershipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.membership");

  return (
    <>
      <PageHero
        title={t("title")}
        intro={t("intro")}
        imageId="membership-hero"
      />
      <MembershipPreview variant="page" />
    </>
  );
}
