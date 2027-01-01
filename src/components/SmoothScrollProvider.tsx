"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __lenisInstance?: Lenis | null;
  }
}

export function scrollToSection(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = window.__lenisInstance;
  if (lenis && !reduced) {
    lenis.scrollTo(el, { offset: -76, duration: 1.05 });
  } else {
    el.scrollIntoView({ behavior: "auto", block: "start" });
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      window.__lenisInstance = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    window.__lenisInstance = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        gsap.ticker.remove(tick);
        lenis.destroy();
        window.__lenisInstance = null;
      }
    };
    media.addEventListener("change", onMotionChange);

    return () => {
      media.removeEventListener("change", onMotionChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}
