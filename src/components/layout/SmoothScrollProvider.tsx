"use client";

import { usePathname } from "@/i18n/navigation";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useEffect, useRef, type ReactNode } from "react";

registerGsap();

type LenisInstance = {
  resize: () => void;
  destroy: () => void;
  on: (event: "scroll", handler: () => void) => () => void;
  raf: (time: number) => void;
};

/**
 * Smooth scrolling via Lenis, synced to GSAP ScrollTrigger.
 * Lenis is dynamically imported and started after idle so it
 * does not compete with LCP on the critical path.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<LenisInstance | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: LenisInstance | null = null;
    let unsubscribe: (() => void) | null = null;
    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;

    const tick = (time: number) => instance?.raf(time * 1000);

    const stop = () => {
      gsap.ticker.remove(tick);
      unsubscribe?.();
      unsubscribe = null;
      instance?.destroy();
      instance = null;
      lenisRef.current = null;
    };

    const start = async () => {
      if (cancelled || reduce.matches) return;
      // Import Lenis only — CSS is loaded once via globals to avoid Turbopack
      // HMR thrash from dynamic CSS side-effect imports.
      const { default: Lenis } = await import("lenis");
      if (cancelled || reduce.matches) return;

      instance = new Lenis({
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
      }) as unknown as LenisInstance;
      unsubscribe = instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = instance;
      // Gallery and Reveal ScrollTriggers may have registered before Lenis.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const schedule = () => {
      stop();
      if (reduce.matches) {
        ScrollTrigger.refresh();
        return;
      }
      const ric = window.requestIdleCallback?.bind(window);
      if (ric) {
        idleId = ric(() => {
          void start();
        }, { timeout: 1200 });
      } else {
        timeoutId = window.setTimeout(() => {
          void start();
        }, 200);
      }
    };

    schedule();
    reduce.addEventListener("change", schedule);

    return () => {
      cancelled = true;
      reduce.removeEventListener("change", schedule);
      if (idleId && window.cancelIdleCallback) {
        window.cancelIdleCallback(idleId);
      }
      window.clearTimeout(timeoutId);
      stop();
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.resize();
    ScrollTrigger.refresh();
  }, [pathname]);

  return <>{children}</>;
}
