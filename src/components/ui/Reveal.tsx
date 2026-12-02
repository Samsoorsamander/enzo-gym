"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { cx } from "@/lib/utils";
import styles from "./Reveal.module.css";

registerGsap();

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      // If ScrollTrigger never fires, restore visibility.
      const safety = window.setTimeout(() => {
        gsap.set(el, { clearProps: "opacity,transform" });
      }, 2500);

      const tween = gsap.fromTo(
        el,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          onComplete: () => {
            window.clearTimeout(safety);
            gsap.set(el, { clearProps: "opacity,transform" });
          },
        },
      );

      return () => {
        window.clearTimeout(safety);
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: ref, dependencies: [delay] },
  );

  return (
    <div ref={ref} className={cx(styles.root, className)}>
      {children}
    </div>
  );
}
