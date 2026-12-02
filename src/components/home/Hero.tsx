"use client";

import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { getImage } from "@/content/images";
import { gsap, registerGsap } from "@/lib/gsap";
import Image from "next/image";
import styles from "./Hero.module.css";

registerGsap();

export function Hero({ alt }: { alt: string }) {
  const t = useTranslations();
  const root = useRef<HTMLElement>(null);
  const asset = getImage("hero-main");

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-media]", { scale: 1.08, duration: 1.6 }, 0)
        .from(
          "[data-hero-copy] > *",
          { y: 36, opacity: 0, duration: 0.9, stagger: 0.12 },
          0.15,
        );
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.hero} aria-label={t("hero.brand")}>
      <div className={styles.media} data-hero-media>
        <Image
          src={asset.src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content} data-hero-copy>
        <span className={`text-label ${styles.brand}`}>{t("hero.brand")}</span>
        <h1 className={`text-display ${styles.headline}`}>{t("hero.headline")}</h1>
        <p className={styles.subline}>{t("hero.subline")}</p>
        <div className={styles.actions}>
          <Button href="/membership">{t("nav.joinNow")}</Button>
          <Button href="/facilities" variant="secondary">
            {t("nav.exploreGym")}
          </Button>
        </div>
      </div>
      <div className={styles.scroll} aria-hidden>
        <span>{t("hero.scroll")}</span>
        <span className={styles.chevron} />
      </div>
    </section>
  );
}
