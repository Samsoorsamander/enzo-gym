import { getTranslations } from "next-intl/server";
import { mainNav } from "@/content/navigation";
import {
  configuredSocial,
  hasAddress,
  isConfigured,
  site,
} from "@/content/site";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import styles from "./Footer.module.css";

export async function Footer() {
  const t = await getTranslations();
  const social = configuredSocial();
  const showAddress = hasAddress();
  const showPhone = isConfigured(site.phone);
  const showEmail = isConfigured(site.email);
  const hasMeta = showAddress || showPhone || showEmail || social.length > 0;

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div>
            <p className={styles.brand}>
              ENZO <span>GYM</span>
            </p>
            <p className={styles.tagline}>{t("site.tagline")}</p>
            {site.isDemo ? (
              <p className={styles.demo}>{t("footer.demoCredit")}</p>
            ) : null}
          </div>
          <nav className={styles.nav} aria-label={t("nav.primaryNav")}>
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className={styles.meta}>
            {hasMeta ? (
              <>
                {isConfigured(site.address.line1) ? <p>{site.address.line1}</p> : null}
                {isConfigured(site.address.line2) ? <p>{site.address.line2}</p> : null}
                {showPhone ? <p>{site.phone}</p> : null}
                {showEmail ? <p>{site.email}</p> : null}
                {social.length > 0 ? (
                  <ul className={styles.social}>
                    {social.map((item) => (
                      <li key={item.key}>
                        <a href={item.href} target="_blank" rel="noreferrer">
                          {item.key}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            ) : (
              <p>{t("footer.detailsPending")}</p>
            )}
          </div>
        </div>
        <div className={styles.bottom}>
          <p>
            © {site.copyrightYear} {t("site.name")}. {t("footer.rights")}
          </p>
          {site.isDemo ? <p>{t("site.demoBadge")}</p> : null}
        </div>
      </Container>
    </footer>
  );
}
