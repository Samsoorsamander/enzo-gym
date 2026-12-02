"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import styles from "./GalleryRail.module.css";

registerGsap();

const DESKTOP_MQ = "(min-width: 900px)";

/**
 * Desktop: sticky viewport + scrubbed horizontal rail (no ScrollTrigger pin).
 * Avoids pin-spacer injection that caused large footer CLS in lab tests.
 * Mobile / reduced-motion: native overflow scroll.
 */
export function GalleryRailClient({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = wrap.current;
      if (!root) return;

      const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const desktopMq = window.matchMedia(DESKTOP_MQ);
      let tween: gsap.core.Tween | null = null;

      const kill = () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
        tween = null;
        root.style.removeProperty("height");
        const rail = root.querySelector<HTMLElement>("[data-gallery-rail]");
        if (rail) gsap.set(rail, { clearProps: "transform" });
      };

      const setup = () => {
        kill();
        const rail = root.querySelector<HTMLElement>("[data-gallery-rail]");
        if (!rail) return;
        if (reduceMq.matches || !desktopMq.matches) return;

        const distance = rail.scrollWidth - rail.clientWidth;
        if (distance <= 0) return;

        const rootStyles = getComputedStyle(document.documentElement);
        const rtl = rootStyles.direction === "rtl";
        const headerHeight =
          parseFloat(rootStyles.getPropertyValue("--header-height")) || 72;
        const demoOffset =
          parseFloat(rootStyles.getPropertyValue("--demo-offset")) || 0;
        const headerOffset = headerHeight + demoOffset;

        // Reserve scroll distance up front so the footer does not jump when
        // animation starts (pin spacers previously caused ~0.37 CLS).
        root.style.height = `${window.innerHeight + distance}px`;

        tween = gsap.to(rail, {
          x: () => {
            const next = rail.scrollWidth - rail.clientWidth;
            return rtl ? next : -next;
          },
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: `top top+=${headerOffset}`,
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      };

      setup();

      const onChange = () => {
        setup();
        ScrollTrigger.refresh();
      };

      desktopMq.addEventListener("change", onChange);
      reduceMq.addEventListener("change", onChange);

      let resizeTimer = 0;
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          setup();
          ScrollTrigger.refresh();
        }, 150);
      };
      window.addEventListener("resize", onResize);

      return () => {
        desktopMq.removeEventListener("change", onChange);
        reduceMq.removeEventListener("change", onChange);
        window.removeEventListener("resize", onResize);
        window.clearTimeout(resizeTimer);
        kill();
      };
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={styles.scrollRoot} data-gallery-root>
      <div className={styles.stickyViewport}>{children}</div>
    </div>
  );
}
