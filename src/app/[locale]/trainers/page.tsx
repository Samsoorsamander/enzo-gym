import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/PageHero";
import { TrainersPreview } from "@/components/home/TrainersPreview";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.trainers" });
  return { title: t("title"), description: t("intro") };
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
      <PageHero title={t("title")} intro={t("intro")} imageId="facility-strength" />
      <TrainersPreview variant="page" />
    </>
  );
}
