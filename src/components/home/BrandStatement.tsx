import { getTranslations } from "next-intl/server";
import { SmartImage } from "@/components/media/SmartImage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./BrandStatement.module.css";

export async function BrandStatement() {
  const t = await getTranslations("brand");

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <Reveal>
            <div className={styles.copy}>
              <span className="text-label">{t("label")}</span>
              <h2 className={`text-h2 ${styles.statement}`}>{t("statement")}</h2>
              <p className={`text-body ${styles.body}`}>{t("body")}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={styles.media}>
              <SmartImage
                id="brand-story"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
