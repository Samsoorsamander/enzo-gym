import { getTranslations } from "next-intl/server";
import { SmartImage } from "@/components/media/SmartImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ImageId } from "@/content/images";
import { programs } from "@/content/programs";
import styles from "./ProgramsPreview.module.css";

type Variant = "preview" | "page";

export async function ProgramsPreview({
  variant = "preview",
}: {
  variant?: Variant;
}) {
  const t = await getTranslations();
  const isPage = variant === "page";

  return (
    <section className={styles.section}>
      <Container>
        {isPage ? null : (
          <Reveal>
            <SectionHeading
              label={t("programs.label")}
              title={t("programs.title")}
            />
          </Reveal>
        )}
        <div className={styles.grid}>
          {programs.map((item, index) => {
            // On the programs page the short PageHero leaves the first card
            // above the fold on mobile — it is the LCP element. Avoid lazy-load
            // and opacity-0 Reveal so paint is not delayed.
            const prioritize = isPage && index === 0;
            const card = (
              <article className={styles.card}>
                <div className={styles.media}>
                  <SmartImage
                    id={item.imageId as ImageId}
                    fill
                    priority={prioritize}
                    quality={prioritize ? 70 : undefined}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className={styles.overlay} />
                </div>
                <div className={styles.copy}>
                  <h3 className={`text-h3 ${styles.title}`}>
                    {t(item.titleKey)}
                  </h3>
                  <p className={styles.description}>{t(item.descriptionKey)}</p>
                </div>
              </article>
            );

            if (prioritize) {
              return <div key={item.id}>{card}</div>;
            }

            return (
              <Reveal key={item.id} delay={index * 0.04}>
                {card}
              </Reveal>
            );
          })}
        </div>
        <div className={styles.cta}>
          {isPage ? (
            <Button href="/membership">{t("nav.joinNow")}</Button>
          ) : (
            <Button href="/programs" variant="secondary">
              {t("programs.cta")}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
