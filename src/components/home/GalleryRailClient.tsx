"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { gsap, registerGsap } from "@/lib/gsap";

registerGsap();

/**
 * Desktop: converts the horizontal rail into a scrubbed ScrollTrigger sequence.
 * Mobile / reduced-motion: keeps native overflow scroll.
 */
export function GalleryRailClient({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = wrap.current;
      if (!root) return;
      const rail = root.querySelector<HTMLElement>("[data-gallery-rail]");
      if (!rail) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const desktop = window.matchMedia("(min-width: 900px)").matches;
      if (reduce || !desktop) return;

      const totalScroll = rail.scrollWidth - rail.clientWidth;
      if (totalScroll <= 0) return;

      gsap.to(rail, {
        x: () => -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top+=72",
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: wrap },
  );

  return <div ref={wrap}>{children}</div>;
}
