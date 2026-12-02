"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { mainNav } from "@/content/navigation";
import { Link } from "@/i18n/navigation";
import { isRtl } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import styles from "./MobileNav.module.css";

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const offscreenX = isRtl(locale) ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label={t("nav.close")}
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            id="mobile-nav"
            className={styles.panel}
            initial={{ x: offscreenX }}
            animate={{ x: 0 }}
            exit={{ x: offscreenX }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.menu")}
          >
            <div className={styles.top}>
              <span className="font-display">{t("site.name")}</span>
              <button type="button" className={styles.close} onClick={onClose}>
                {t("nav.close")}
              </button>
            </div>
            <nav className={styles.list}>
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.link}
                  onClick={onClose}
                >
                  {t(item.key)}
                </Link>
              ))}
            </nav>
            <div className={styles.cta}>
              <Button href="/membership" fullWidth onClick={onClose}>
                {t("nav.joinNow")}
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
