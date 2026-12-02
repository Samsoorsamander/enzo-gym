import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import styles from "./Testimonials.module.css";

export async function Testimonials() {
  if (!site.showTestimonials || testimonials.length < 1) return null;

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
        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <blockquote className={styles.card}>
                {item.isDemo ? (
                  <span className={styles.demoTag}>
                    {t("testimonials.demoLabel")}
                  </span>
                ) : null}
                <p className={styles.quote}>{t(item.quoteKey)}</p>
                <footer className={styles.meta}>
                  <cite className={styles.name}>{t(item.nameKey)}</cite>
                  <span> — {t(item.roleKey)}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
