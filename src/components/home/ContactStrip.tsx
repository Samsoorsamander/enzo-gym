import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  configuredSocial,
  hasAddress,
  hasHours,
  isConfigured,
  site,
} from "@/content/site";
import styles from "./ContactStrip.module.css";

export async function ContactStrip() {
  const t = await getTranslations();
  const social = configuredSocial();
  const showAddress = hasAddress();
  const showPhone = isConfigured(site.phone);
  const showWhatsapp = isConfigured(site.whatsapp);
  const showHours = hasHours();
  const showMap = isConfigured(site.mapEmbedUrl);
  const hasAnyDetail = showAddress || showPhone || showWhatsapp || showHours;

  return (
    <section className={styles.section} id="contact">
      <Container>
        <Reveal>
          <SectionHeading
            label={t("contact.label")}
            title={t("contact.title")}
          />
        </Reveal>
        {site.isDemo ? (
          <p className={styles.demoNote}>{t("contact.demoContactNote")}</p>
        ) : null}
        <div className={styles.grid}>
          <Reveal>
            {hasAnyDetail ? (
              <dl className={styles.list}>
                {showAddress ? (
                  <div className={styles.item}>
                    <dt>{t("contact.address")}</dt>
                    <dd>
                      {isConfigured(site.address.line1) ? (
                        <>
                          {site.address.line1}
                          <br />
                        </>
                      ) : null}
                      {isConfigured(site.address.line2) ? site.address.line2 : null}
                    </dd>
                  </div>
                ) : null}
                {showPhone ? (
                  <div className={styles.item}>
                    <dt>{t("contact.phone")}</dt>
                    <dd>
                      <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {showWhatsapp ? (
                  <div className={styles.item}>
                    <dt>{t("contact.whatsapp")}</dt>
                    <dd>{site.whatsapp}</dd>
                  </div>
                ) : null}
                {showHours ? (
                  <div className={styles.item}>
                    <dt>{t("contact.hours")}</dt>
                    <dd>
                      {isConfigured(site.hours.weekdays) ? (
                        <>
                          {t("contact.weekdays")}: {site.hours.weekdays}
                          <br />
                        </>
                      ) : null}
                      {isConfigured(site.hours.weekend) ? (
                        <>
                          {t("contact.weekend")}: {site.hours.weekend}
                        </>
                      ) : null}
                    </dd>
                  </div>
                ) : null}
              </dl>
            ) : (
              <p className={styles.pending}>{t("contact.detailsPending")}</p>
            )}
            {social.length > 0 ? (
              <div className={styles.social}>
                <p className={styles.socialLabel}>{t("contact.socialLabel")}</p>
                <ul className={styles.socialList}>
                  {social.map((item) => (
                    <li key={item.key}>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {t(`contact.social.${item.key}`)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className={styles.actions}>
              <Button href="/contact">{t("contact.formTitle")}</Button>
              <Button href="/membership" variant="secondary">
                {t("nav.joinNow")}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            {showMap ? (
              <div className={styles.mapFrame}>
                <iframe
                  title={t("contact.mapTitle")}
                  src={site.mapEmbedUrl}
                  className={styles.iframe}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className={styles.map} role="note">
                {t("contact.mapPending")}
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
