"use client";

import { usePathname } from "@/i18n/navigation";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useState, type ReactNode } from "react";

registerGsap();

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;
    let unsubscribe: (() => void) | null = null;

    const tick = (time: number) => instance?.raf(time * 1000);

    const stop = () => {
      gsap.ticker.remove(tick);
      unsubscribe?.();
      instance?.destroy();
      instance = null;
      setLenis(null);
    };

    const start = () => {
      instance = new Lenis({
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
      });
      unsubscribe = instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    };

    const sync = () => {
      stop();
      if (!reduce.matches) start();
      ScrollTrigger.refresh();
    };

    sync();
    reduce.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      stop();
    };
  }, []);

  useEffect(() => {
    lenis?.resize();
    ScrollTrigger.refresh();
  }, [pathname, lenis]);

  return <>{children}</>;
}
