"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { mainNav } from "@/content/navigation";
import { Link } from "@/i18n/navigation";
import { isRtl } from "@/i18n/routing";
import { usePrefersReducedMotion } from "@/lib/motion";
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
  const reduce = usePrefersReducedMotion();
  const offscreenX = isRtl(locale) ? "-100%" : "100%";
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  const transition = reduce
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 320, damping: 32 };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label={t("nav.close")}
            className={styles.overlay}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            ref={panelRef}
            id="mobile-nav"
            className={styles.panel}
            initial={reduce ? false : { x: offscreenX }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: offscreenX }}
            transition={transition}
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.menu")}
          >
            <div className={styles.top}>
              <span className="font-display">{t("site.name")}</span>
              <button
                ref={closeRef}
                type="button"
                className={styles.close}
                onClick={onClose}
              >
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
