import { getTranslations, setRequestLocale } from "next-intl/server";
import { BrandStatement } from "@/components/home/BrandStatement";
import { ContactStrip } from "@/components/home/ContactStrip";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { GalleryRail } from "@/components/home/GalleryRail";
import { Hero } from "@/components/home/Hero";
import { MembershipPreview } from "@/components/home/MembershipPreview";
import { Motivational } from "@/components/home/Motivational";
import { Pillars } from "@/components/home/Pillars";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { TrainersPreview } from "@/components/home/TrainersPreview";
import { Marquee } from "@/components/ui/Marquee";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <Hero alt={t("images.heroMain")} />
      <Marquee
        items={[
          t("motivational.quote"),
          t("motivational.sub"),
          t("site.tagline"),
        ]}
      />
      <BrandStatement />
      <Pillars />
      <FacilitiesPreview />
      <ProgramsPreview />
      <TrainersPreview />
      <GalleryRail />
      <MembershipPreview />
      <Testimonials />
      <Motivational />
      <ContactStrip />
    </>
  );
}
