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

      // Keep headline/subline visible immediately — LCP is the H1 text.
      // Animate media + CTAs only so cinematic motion does not delay paint.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-media]", { scale: 1.06, duration: 1.4 }, 0).from(
        "[data-hero-actions]",
        { y: 18, opacity: 0, duration: 0.7 },
        0.2,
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
          loading="eager"
          fetchPriority="high"
          quality={70}
          sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 1600px"
          style={{ objectFit: "cover", objectPosition: "center 28%" }}
        />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <span className={`text-label ${styles.brand}`}>{t("hero.brand")}</span>
        <h1 className={`text-display ${styles.headline}`}>{t("hero.headline")}</h1>
        <p className={styles.subline}>{t("hero.subline")}</p>
        <div className={styles.actions} data-hero-actions>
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
