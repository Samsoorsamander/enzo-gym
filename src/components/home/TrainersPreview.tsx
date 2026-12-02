import { getTranslations } from "next-intl/server";
import { SmartImage } from "@/components/media/SmartImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ImageId } from "@/content/images";
import { trainers } from "@/content/trainers";
import styles from "./TrainersPreview.module.css";

type Variant = "preview" | "page";

export async function TrainersPreview({
  variant = "preview",
}: {
  variant?: Variant;
}) {
  const t = await getTranslations();
  const isPage = variant === "page";
  const list = isPage ? trainers : trainers.slice(0, 4);

  return (
    <section className={styles.section}>
      <Container>
        {isPage ? null : (
          <Reveal>
            <SectionHeading
              label={t("trainers.label")}
              title={t("trainers.title")}
            />
          </Reveal>
        )}
        <Reveal>
          <p className={styles.pending}>{t("trainers.sampleNote")}</p>
        </Reveal>
        <div className={styles.grid}>
          {list.map((item, index) => {
            const specialties = t.raw(item.specialtiesKey) as string[];
            return (
              <Reveal key={item.id} delay={index * 0.05}>
                <article className={styles.card}>
                  <div className={styles.media}>
                    <SmartImage
                      id={item.imageId as ImageId}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                    />
                  </div>
                  <div className={styles.copy}>
                    <h3 className={`text-h3 ${styles.name}`}>
                      {t(item.nameKey)}
                    </h3>
                    <p className={styles.specialty}>{t(item.titleKey)}</p>
                    {isPage ? (
                      <p className={styles.bio}>{t(item.bioKey)}</p>
                    ) : null}
                    <ul className={styles.tags}>
                      {specialties.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <p className={styles.experience}>{t(item.experienceKey)}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className={styles.cta}>
          {isPage ? (
            <Button href="/membership">{t("nav.joinNow")}</Button>
          ) : (
            <Button href="/trainers" variant="secondary">
              {t("trainers.cta")}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
