import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.programs" });
  const title = t("title");
  const description = t("intro");
  return {
    title,
    description,
    alternates: localeAlternates(locale, "/programs"),
    openGraph: pageOpenGraph(locale, "/programs", title, description),
  };
}

export default async function ProgramsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.programs");

  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} imageId="program-sc" />
      <ProgramsPreview variant="page" />
    </>
  );
}
