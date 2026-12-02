import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { membershipPlans } from "@/content/membership";
import { cx } from "@/lib/utils";
import styles from "./MembershipPreview.module.css";

type Variant = "preview" | "page";

export async function MembershipPreview({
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
              label={t("membership.label")}
              title={t("membership.title")}
            />
          </Reveal>
        )}
        <Reveal>
          <p className={styles.priceNote}>{t("membership.samplePricingNote")}</p>
        </Reveal>
        <div className={styles.grid}>
          {membershipPlans.map((plan, index) => {
            const benefits = t.raw(plan.benefitsKey) as string[];
            return (
              <Reveal key={plan.id} delay={index * 0.05}>
                <article
                  className={cx(styles.card, plan.featured && styles.featured)}
                >
                  {plan.featured ? (
                    <span className={styles.badge}>{t("membership.featured")}</span>
                  ) : null}
                  <h3 className={`text-h3 ${styles.planTitle}`}>
                    {t(plan.titleKey)}
                  </h3>
                  <div className={styles.priceBlock}>
                    <p className={styles.price}>{t(plan.priceKey)}</p>
                    <p className={styles.period}>{t(plan.periodKey)}</p>
                    <p className={styles.duration}>{t(plan.durationKey)}</p>
                  </div>
                  <ul className={styles.benefits}>
                    {benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                  <Button
                    href="/contact"
                    variant={plan.featured ? "primary" : "secondary"}
                  >
                    {t(plan.ctaKey)}
                  </Button>
                </article>
              </Reveal>
            );
          })}
        </div>
        {isPage ? null : (
          <div className={styles.cta}>
            <Button href="/membership" variant="ghost">
              {t("membership.cta")}
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
