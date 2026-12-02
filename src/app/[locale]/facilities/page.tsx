import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SmartImage } from "@/components/media/SmartImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { facilities } from "@/content/facilities";
import type { ImageId } from "@/content/images";
import styles from "@/components/pages/FacilitiesPage.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.facilities" });
  const title = t("title");
  const description = t("intro");
  return {
    title,
    description,
    alternates: localeAlternates(locale, "/facilities"),
    openGraph: pageOpenGraph(locale, "/facilities", title, description),
  };
}

export default async function FacilitiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <PageHero
        title={t("pages.facilities.title")}
        intro={t("pages.facilities.intro")}
        imageId="facility-strength"
      />
      <section className="section">
        <Container>
          <Reveal>
            <p className={styles.lead}>{t("pages.facilities.lead")}</p>
          </Reveal>
          <div className={styles.stack}>
            {facilities.map((item, index) => {
              const reverse = index % 2 === 1;
              const wide = index % 3 === 0;
              return (
                <Reveal key={item.id} delay={index * 0.03}>
                  <article
                    className={`${styles.row} ${reverse ? styles.rowReverse : ""} ${wide ? styles.rowWide : ""}`}
                  >
                    <div
                      className={`${styles.media} ${index % 4 === 2 ? styles.mediaTall : ""}`}
                    >
                      <SmartImage
                        id={item.imageId as ImageId}
                        fill
                        sizes="(max-width: 900px) 100vw, 55vw"
                      />
                    </div>
                    <div className={styles.copy}>
                      <span className={`text-label ${styles.index}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className={`text-h2 ${styles.title}`}>
                        {t(item.titleKey)}
                      </h2>
                      <p className={styles.body}>{t(item.descriptionKey)}</p>
                      <ul className={styles.features}>
                        {(t.raw(item.featuresKey) as string[]).map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal>
            <div className={styles.outro}>
              <h2 className={`text-h3 ${styles.outroTitle}`}>
                {t("pages.facilities.outroTitle")}
              </h2>
              <p className={styles.outroBody}>{t("pages.facilities.outroBody")}</p>
              <div className={styles.actions}>
                <Button href="/programs">
                  {t("pages.facilities.ctaPrograms")}
                </Button>
                <Button href="/membership" variant="secondary">
                  {t("pages.facilities.ctaMembership")}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
