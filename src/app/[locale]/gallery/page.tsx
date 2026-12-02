import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SmartImage } from "@/components/media/SmartImage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { galleryImageIds, type ImageId } from "@/content/images";
import styles from "@/components/pages/GalleryPage.module.css";

const layoutClass = [
  `${styles.tile} ${styles.tileWide} ${styles.span7}`,
  `${styles.tile} ${styles.tileTall} ${styles.span5}`,
  `${styles.tile} ${styles.span6}`,
  `${styles.tile} ${styles.span6}`,
  `${styles.tile} ${styles.tileTall} ${styles.span4}`,
  `${styles.tile} ${styles.tileFeature} ${styles.span8}`,
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.gallery" });
  const title = t("title");
  const description = t("intro");
  return {
    title,
    description,
    alternates: localeAlternates(locale, "/gallery"),
    openGraph: pageOpenGraph(locale, "/gallery", title, description),
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.gallery");

  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} imageId="gallery-3" />
      <section className="section">
        <Container>
          <Reveal>
            <p className={styles.lead}>{t("lead")}</p>
          </Reveal>
          <div className={styles.mosaic}>
            {galleryImageIds.map((id, index) => (
              <Reveal
                key={id}
                delay={index * 0.03}
                className={layoutClass[index % layoutClass.length]}
              >
                <SmartImage
                  id={id as ImageId}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
