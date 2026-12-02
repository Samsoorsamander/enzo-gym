import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SmartImage } from "@/components/media/SmartImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import styles from "@/components/pages/AboutPage.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.about" });
  const title = t("title");
  const description = t("intro");
  return {
    title,
    description,
    alternates: localeAlternates(locale, "/about"),
    openGraph: pageOpenGraph(locale, "/about", title, description),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.about");

  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} imageId="about-hero" />

      <section className={styles.block}>
        <Reveal>
          <div className={styles.copy}>
            <span className={`text-label ${styles.label}`}>
              {t("philosophyLabel")}
            </span>
            <h2 className={`text-h2 ${styles.title}`}>{t("philosophyTitle")}</h2>
            <p className={styles.body}>{t("philosophyBody")}</p>
          </div>
        </Reveal>
      </section>

      <section className={`${styles.block} ${styles.blockAlt}`}>
        <div className={styles.split}>
          <Reveal>
            <div className={styles.media}>
              <SmartImage id="brand-story" fill sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
            <p className={styles.caption}>{t("visualCaption")}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <div>
              <span className={`text-label ${styles.label}`}>
                {t("mindsetLabel")}
              </span>
              <h2 className={`text-h2 ${styles.title}`}>{t("mindsetTitle")}</h2>
              <p className={styles.body}>{t("mindsetBody")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.block}>
        <Reveal>
          <div className={styles.copy}>
            <span className={`text-label ${styles.label}`}>
              {t("standardLabel")}
            </span>
            <h2 className={`text-h2 ${styles.title}`}>{t("standardTitle")}</h2>
            <p className={styles.body}>{t("standardBody")}</p>
          </div>
        </Reveal>
      </section>

      <section className={styles.cta}>
        <Reveal>
          <h2 className={`text-h2 ${styles.ctaTitle}`}>{t("ctaTitle")}</h2>
          <p className={styles.ctaBody}>{t("ctaBody")}</p>
          <div className={styles.actions}>
            <Button href="/programs">{t("ctaPrograms")}</Button>
            <Button href="/contact" variant="secondary">
              {t("ctaContact")}
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
