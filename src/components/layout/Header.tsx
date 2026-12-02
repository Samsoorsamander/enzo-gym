"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { mainNav } from "@/content/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/utils";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav } from "./MobileNav";
import styles from "./Header.module.css";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className={cx(styles.header, scrolled && styles.scrolled)}>
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label={t("site.name")}>
            ENZO <span>GYM</span>
          </Link>

          <nav className={styles.desktopNav} aria-label={t("nav.primaryNav")}>
            {mainNav
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={pathname === item.href}
                >
                  {t(item.key)}
                </Link>
              ))}
          </nav>

          <div className={styles.actions}>
            <LocaleSwitcher />
            <div className={styles.desktopCta}>
              <Button href="/membership" variant="primary">
                {t("nav.joinNow")}
              </Button>
            </div>
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(true)}
            >
              {t("nav.menu")}
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
