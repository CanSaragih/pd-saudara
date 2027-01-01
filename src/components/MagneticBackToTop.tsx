"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpIcon } from "./Icons";
import { scrollToSection } from "./SmoothScrollProvider";

interface MagneticBackToTopProps {
  mode: "scroll-top" | "home-link";
  variant?: "compact" | "stamp";
}

/**
 * Icon-only Back-to-Top toggle button with tactile magnetic cursor pull on hover
 * (uses GSAP quickTo spring physics, automatically bypassed under prefers-reduced-motion).
 */
export function MagneticBackToTop({
  mode,
  variant = "compact",
}: MagneticBackToTopProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);
  const innerXToRef = useRef<gsap.QuickToFunc | null>(null);
  const innerYToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    xToRef.current = gsap.quickTo(outer, "x", {
      duration: 0.42,
      ease: "power3.out",
    });
    yToRef.current = gsap.quickTo(outer, "y", {
      duration: 0.42,
      ease: "power3.out",
    });
    innerXToRef.current = gsap.quickTo(inner, "x", {
      duration: 0.34,
      ease: "power3.out",
    });
    innerYToRef.current = gsap.quickTo(inner, "y", {
      duration: 0.34,
      ease: "power3.out",
    });

    return () => {
      gsap.killTweensOf([outer, inner]);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (!outerRef.current || !xToRef.current || !yToRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const pull = variant === "stamp" ? 0.32 : 0.38;
    xToRef.current(relX * pull);
    yToRef.current(relY * pull);
    innerXToRef.current?.(relX * (pull * 0.55));
    innerYToRef.current?.(relY * (pull * 0.55));
  };

  const handlePointerLeave = () => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    gsap.to(outer, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)" });
    gsap.to(inner, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)" });
  };

  const ariaLabel =
    mode === "scroll-top" ? "Kembali ke atas halaman" : "Kembali ke beranda";

  const content =
    variant === "stamp" ? (
      <span className="relative inline-flex h-[108px] w-[108px] items-center justify-center">
        <svg
          data-footer-stamp=""
          viewBox="0 0 120 120"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full text-[#cfd9d4] will-change-transform"
        >
          <defs>
            <path
              id="footer-stamp-circle"
              d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="9.2"
            fontWeight="600"
            letterSpacing="2.4"
            fontFamily="var(--font-body)"
          >
            <textPath href="#footer-stamp-circle">
              PD SAUDARA · SUKAJADI BANDUNG ·{" "}
            </textPath>
          </text>
        </svg>
        <span
          ref={innerRef}
          className="chamfer-btn inline-flex h-12 w-12 items-center justify-center bg-[#f06a2b] text-[#0d1d17] will-change-transform transition-colors duration-200 group-hover:bg-[#ffffff]"
        >
          <ArrowUpIcon className="h-5 w-5" />
        </span>
      </span>
    ) : (
      <span className="chamfer-btn inline-flex h-12 w-12 items-center justify-center border border-[#3d5c4e] bg-[#142820] text-[#f4f7f5] transition-colors duration-200 group-hover:border-[#f06a2b] group-hover:bg-[#f06a2b] group-hover:text-[#0d1d17]">
        <span ref={innerRef} className="inline-flex will-change-transform">
          <ArrowUpIcon className="h-5 w-5" />
        </span>
      </span>
    );

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-flex will-change-transform"
    >
      {mode === "scroll-top" ? (
        <button
          type="button"
          aria-label={ariaLabel}
          title={ariaLabel}
          onClick={() => scrollToSection("#gerbang")}
          className="group inline-flex min-h-[48px] min-w-[48px] items-center justify-center active:scale-95"
        >
          {content}
        </button>
      ) : (
        <Link
          href="/"
          aria-label={ariaLabel}
          title={ariaLabel}
          className="group inline-flex min-h-[48px] min-w-[48px] items-center justify-center active:scale-95"
        >
          {content}
        </Link>
      )}
    </div>
  );
}

/** Floating bottom-right magnetic icon toggle appearing past Hero and hiding cleanly once Footer enters view */
export function FloatingMagneticBackToTop() {
  const [pastHero, setPastHero] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const footer = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footer) {
      observer = new IntersectionObserver(
        (entries) => {
          setFooterInView(entries[0]?.isIntersecting ?? false);
        },
        { threshold: 0.08 }
      );
      observer.observe(footer);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !footerInView;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-40 hidden transition-all duration-300 ease-[var(--ease-architectural)] md:block ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MagneticBackToTop mode="scroll-top" variant="compact" />
    </div>
  );
}
