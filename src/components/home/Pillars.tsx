import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Pillars.module.css";

const keys = ["strength", "focus", "discipline"] as const;

export async function Pillars() {
  const t = await getTranslations("pillars");

  return (
    <section className={styles.section} aria-labelledby="pillars-heading">
      <Container>
        <Reveal>
          <p className={`text-label ${styles.label}`} id="pillars-heading">
            {t("label")}
          </p>
        </Reveal>
        <div className={styles.grid}>
          {keys.map((key, index) => (
            <Reveal key={key} delay={index * 0.06}>
              <article className={styles.item}>
                <h3 className={`text-h3 ${styles.title}`}>{t(`items.${key}.title`)}</h3>
                <p className={styles.body}>{t(`items.${key}.body`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
