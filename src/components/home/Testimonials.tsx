import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/testimonials";
import styles from "./Testimonials.module.css";

export async function Testimonials() {
  const t = await getTranslations();

  return (
    <section className={styles.section}>
      <Container>
        <Reveal>
          <SectionHeading
            label={t("testimonials.label")}
            title={t("testimonials.title")}
          />
        </Reveal>
        <p className={styles.note}>{t("testimonials.note")}</p>
        {testimonials.length === 0 ? (
          <Reveal delay={0.04}>
            <div className={styles.empty}>
              <h3 className="text-h3">{t("testimonials.emptyTitle")}</h3>
              <p>{t("testimonials.emptyBody")}</p>
              <div className={styles.emptyCta}>
                <Button href="/contact" variant="secondary">
                  {t("testimonials.cta")}
                </Button>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className={styles.grid}>
            {testimonials.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <blockquote className={styles.card}>
                  <p className={styles.quote}>{t(item.quoteKey)}</p>
                  <footer className={styles.meta}>
                    <cite className={styles.name}>{t(item.nameKey)}</cite>
                    <span> — {t(item.roleKey)}</span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
