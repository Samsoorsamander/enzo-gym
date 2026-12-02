import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, pageOpenGraph } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  configuredSocial,
  hasAddress,
  hasHours,
  isConfigured,
  site,
} from "@/content/site";
import styles from "@/components/pages/ContactPage.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.contact" });
  const title = t("title");
  const description = t("intro");
  return {
    title,
    description,
    alternates: localeAlternates(locale, "/contact"),
    openGraph: pageOpenGraph(locale, "/contact", title, description),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const social = configuredSocial();
  const showAddress = hasAddress();
  const showPhone = isConfigured(site.phone);
  const showWhatsapp = isConfigured(site.whatsapp);
  const showEmail = isConfigured(site.email);
  const showHours = hasHours();
  const showMap = isConfigured(site.mapEmbedUrl);
  const hasAnyDetail =
    showAddress || showPhone || showWhatsapp || showEmail || showHours;
  const whatsappHref = showWhatsapp
    ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`
    : "";

  return (
    <>
      <PageHero
        title={t("pages.contact.title")}
        intro={t("pages.contact.intro")}
        imageId="membership-hero"
      />
      <section className="section">
        <Container>
          <div className={styles.layout}>
            <Reveal>
              <div className={styles.invite}>
                <h2 className={`text-h3 ${styles.inviteTitle}`}>
                  {t("contact.inviteTitle")}
                </h2>
                <p className={styles.inviteBody}>{t("contact.inviteBody")}</p>
                {site.isDemo ? (
                  <p className={styles.demoNote}>{t("contact.demoContactNote")}</p>
                ) : null}
                <h3 className={`text-h3 ${styles.formHeading}`}>
                  {t("contact.formTitle")}
                </h3>
                <ContactForm />
                <div className={styles.actions}>
                  {showWhatsapp ? (
                    <Button href={whatsappHref}>{t("contact.whatsappCta")}</Button>
                  ) : null}
                  <Button href="/membership" variant="secondary">
                    {t("nav.joinNow")}
                  </Button>
                  <Button href="/programs" variant="ghost">
                    {t("nav.programs")}
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <aside className={styles.panel}>
                {hasAnyDetail ? (
                  <dl className={styles.details}>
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
                          {isConfigured(site.address.line2)
                            ? site.address.line2
                            : null}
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
                    {showEmail ? (
                      <div className={styles.item}>
                        <dt>{t("contact.email")}</dt>
                        <dd>
                          <a href={`mailto:${site.email}`}>{site.email}</a>
                        </dd>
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
                  <div>
                    <p className={styles.socialLabel}>{t("contact.socialLabel")}</p>
                    <ul className={styles.socialList}>
                      {social.map((item) => (
                        <li key={item.key}>
                          <a href={item.href} target="_blank" rel="noreferrer">
                            {item.key}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {showMap ? (
                  <div className={styles.mapFrame}>
                    <iframe
                      title={t("contact.mapPending")}
                      src={site.mapEmbedUrl}
                      className={styles.iframe}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className={styles.map}>{t("contact.mapPending")}</div>
                )}
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
