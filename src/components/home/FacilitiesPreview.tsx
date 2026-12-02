import { getTranslations } from "next-intl/server";
import { SmartImage } from "@/components/media/SmartImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { facilities } from "@/content/facilities";
import type { ImageId } from "@/content/images";
import styles from "./FacilitiesPreview.module.css";

export async function FacilitiesPreview() {
  const t = await getTranslations();

  return (
    <section className={styles.section} id="facilities-preview">
      <Container>
        <Reveal>
          <SectionHeading
            label={t("facilities.label")}
            title={t("facilities.title")}
          />
        </Reveal>
        <div className={styles.list}>
          {facilities.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className={styles.item}>
                <div className={styles.media}>
                  <SmartImage
                    id={item.imageId as ImageId}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className={styles.copy}>
                  <h3 className={`text-h3 ${styles.title}`}>
                    {t(item.titleKey)}
                  </h3>
                  <p className={styles.description}>{t(item.descriptionKey)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className={styles.cta}>
          <Button href="/facilities" variant="secondary">
            {t("facilities.cta")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
