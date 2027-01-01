"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRICELIST_TABLES, TOTAL_PRICELIST_ITEMS } from "@/data/pricelist";
import { SteelPanoramaStrip } from "./ScrollRevealPrimitives";

/**
 * Video 4 (f05) + Video 2 (f07):
 * 3 sharp chamfered-top-right architectural steel standard cards with masked curtain
 * wipe, live numeric ticker (0->12m, 0->14, 0->6m), SVG blueprint draw, and dual-layer
 * horizontal scrolling Steel Depot Panorama below.
 */
export function SteelFactsPanoramaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Architectural curtain wipe (clip-path) instead of plain fade-up
      gsap.fromTo(
        "[data-fact-card]",
        { clipPath: "inset(0 0 100% 0)", y: 24 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "clipPath,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );

      // Kinetic numeric counters
      const counters = sectionRef.current!.querySelectorAll<HTMLElement>(
        "[data-count-target]"
      );
      counters.forEach((el) => {
        const target = Number(el.dataset.countTarget || 0);
        const suffix = el.dataset.countSuffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 0.9,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            once: true,
          },
        });
      });

      const drawPaths = sectionRef.current!.querySelectorAll<SVGGeometryElement>(
        "[data-fact-draw]"
      );
      drawPaths.forEach((el) => {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(drawPaths, {
        strokeDashoffset: 0,
        duration: 0.65,
        stagger: 0.018,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="standar"
      ref={sectionRef}
      aria-label="Standar ukuran besi dan ringkasan katalog"
      className="bg-[var(--bg-canvas)] pt-8 sm:pt-12 lg:pt-16"
    >
      <div className="site-shell pb-8 sm:pb-12 lg:pb-14">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {/* Card 1: 12 meter steel standard */}
          <article
            data-fact-card=""
            className="relative border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6"
          >
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 h-5 w-5 border-b border-l border-[var(--border-hairline)] bg-[var(--bg-paper)]"
            />
            <div className="flex items-start gap-3.5 sm:gap-4">
              <p
                data-count-target="12"
                data-count-suffix="m"
                className="tabular-nums shrink-0 font-[family-name:var(--font-display)] text-[clamp(2.1rem,6vw,3.4rem)] font-extrabold leading-none tracking-[-0.05em] text-[var(--ink-primary)]"
              >
                12m
              </p>
              <p className="min-w-0 pt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:pt-1 sm:text-sm">
                panjang standar pabrik untuk besi beton SNI, WF, dan H-Beam
              </p>
            </div>

            <svg
              viewBox="0 0 320 72"
              fill="none"
              aria-hidden="true"
              className="mt-4 h-auto w-full text-[var(--ink-primary)] sm:mt-6"
            >
              <line data-fact-draw="" x1="14" y1="26" x2="306" y2="26" stroke="var(--accent)" strokeWidth="3.2" />
              <path data-fact-draw="" d="M14 12 V42 M160 16 V38 M306 12 V42" stroke="currentColor" strokeWidth="1.4" />
              <rect
                data-fact-draw=""
                x="114"
                y="14"
                width="92"
                height="24"
                fill="var(--bg-surface)"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <text
                x="160"
                y="30"
                textAnchor="middle"
                fill="currentColor"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-body)"
              >
                WF · ULIR
              </text>
              <text x="14" y="60" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                0 m
              </text>
              <text x="150" y="60" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                6 m
              </text>
              <text x="282" y="60" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                12 m
              </text>
            </svg>
          </article>

          {/* Card 2: Exact live catalog tables & products */}
          <article
            data-fact-card=""
            className="relative border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6"
          >
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 h-5 w-5 border-b border-l border-[var(--border-hairline)] bg-[var(--bg-paper)]"
            />
            <div className="flex items-start gap-3.5 sm:gap-4">
              <p
                data-count-target={String(PRICELIST_TABLES.length)}
                data-count-suffix=""
                className="tabular-nums shrink-0 font-[family-name:var(--font-display)] text-[clamp(2.1rem,6vw,3.4rem)] font-extrabold leading-none tracking-[-0.05em] text-[var(--ink-primary)]"
              >
                {PRICELIST_TABLES.length}
              </p>
              <p className="min-w-0 pt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:pt-1 sm:text-sm">
                tabel kategori, {TOTAL_PRICELIST_ITEMS} item besi dan baja di daftar
                harga
              </p>
            </div>

            <svg
              viewBox="0 0 320 72"
              fill="none"
              aria-hidden="true"
              className="mt-4 h-auto w-full text-[var(--ink-primary)] sm:mt-6"
            >
              {Array.from({ length: 14 }).map((_, i) => (
                <rect
                  key={i}
                  data-fact-draw=""
                  x={10 + i * 21.5}
                  y={10}
                  width={17}
                  height={34}
                  stroke={i < 4 ? "var(--accent)" : "currentColor"}
                  strokeWidth="1.25"
                />
              ))}
              <line data-fact-draw="" x1="10" y1="27" x2="309" y2="27" stroke="currentColor" strokeWidth="1" opacity="0.45" />
              <text x="10" y="60" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                Beton SNI
              </text>
              <text x="106" y="60" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                WF · H-Beam
              </text>
              <text x="220" y="60" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                Pipa · Plat · Atap
              </text>
            </svg>
          </article>

          {/* Card 3: 6 meter secondary steel standard (spans 2 cols cleanly on tablet sm..md) */}
          <article
            data-fact-card=""
            className="relative border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:col-span-2 sm:p-6 lg:col-span-1"
          >
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 h-5 w-5 border-b border-l border-[var(--border-hairline)] bg-[var(--bg-paper)]"
            />
            <div className="flex items-start gap-3.5 sm:gap-4">
              <p
                data-count-target="6"
                data-count-suffix="m"
                className="tabular-nums shrink-0 font-[family-name:var(--font-display)] text-[clamp(2.1rem,6vw,3.4rem)] font-extrabold leading-none tracking-[-0.05em] text-[var(--ink-primary)]"
              >
                6m
              </p>
              <p className="min-w-0 pt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:pt-1 sm:text-sm">
                panjang standar kanal UNP, CNP, besi siku, pipa, dan hollow
              </p>
            </div>

            <svg
              viewBox="0 0 320 72"
              fill="none"
              aria-hidden="true"
              className="mt-4 h-auto w-full text-[var(--ink-primary)] sm:mt-6 sm:max-w-[420px] lg:max-w-none"
            >
              <path data-fact-draw="" d="M26 12 H54 V20 H34 V38 H54 V46 H26 Z" stroke="currentColor" strokeWidth="1.4" />
              <path data-fact-draw="" d="M98 12 H108 V38 H134 V46 H98 Z" stroke="currentColor" strokeWidth="1.4" />
              <rect data-fact-draw="" x="174" y="14" width="38" height="30" stroke="var(--accent)" strokeWidth="1.8" />
              <rect data-fact-draw="" x="181" y="21" width="24" height="16" stroke="var(--accent)" strokeWidth="1.1" />
              <circle data-fact-draw="" cx="272" cy="29" r="16" stroke="currentColor" strokeWidth="1.4" />
              <circle data-fact-draw="" cx="272" cy="29" r="10" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
              <text x="26" y="62" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                UNP
              </text>
              <text x="104" y="62" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                Siku
              </text>
              <text x="177" y="62" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                Hollow
              </text>
              <text x="260" y="62" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-body)">
                Pipa
              </text>
            </svg>
          </article>
        </div>
      </div>

      <SteelPanoramaStrip variant="light" direction="left" />
    </section>
  );
}
