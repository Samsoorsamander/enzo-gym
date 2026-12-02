import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/PageHero";
import { MembershipPreview } from "@/components/home/MembershipPreview";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.membership" });
  return { title: t("title"), description: t("intro") };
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
