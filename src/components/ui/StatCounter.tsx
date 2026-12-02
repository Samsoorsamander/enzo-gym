"use client";

import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import styles from "./StatCounter.module.css";

registerGsap();

const keys = ["stations", "coaches", "hours"] as const;

export function StatCounter() {
  const t = useTranslations("stats");
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const values = el.querySelectorAll<HTMLElement>("[data-value]");

      values.forEach((node) => {
        const end = Number(node.dataset.value ?? 0);
        if (reduce) {
          node.textContent = String(end);
          return;
        }
        const obj = { n: 0 };
        gsap.to(obj, {
          n: end,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            node.textContent = String(Math.round(obj.n));
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={styles.grid}>
      {keys.map((key) => (
        <div key={key} className={styles.stat}>
          <div className={styles.value} data-value={t(`${key}.value`)}>
            0
          </div>
          <p className={`text-label ${styles.label}`}>{t(`${key}.label`)}</p>
        </div>
      ))}
    </div>
  );
}
