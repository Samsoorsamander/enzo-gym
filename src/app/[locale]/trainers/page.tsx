import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { TrainersPreview } from "@/components/home/TrainersPreview";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.trainers" });
  const title = t("title");
  const description = t("intro");
  return {
    title,
    description,
    alternates: localeAlternates(locale, "/trainers"),
    openGraph: pageOpenGraph(locale, "/trainers", title, description),
  };
}

export default async function TrainersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.trainers");

  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} imageId="trainer-1" />
      <TrainersPreview variant="page" />
    </>
  );
}
