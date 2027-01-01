"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SteelPanoramaStripProps {
  variant?: "light" | "dark";
  direction?: "left" | "right";
}

/**
 * Dual-layer scroll-scrubbed Steel Depot Panorama SVG:
 * Background horizon/crane rail glides slower while foreground steel racks,
 * rebar stacks, and flatbed truck glide faster with rotating truck wheels.
 */
export function SteelPanoramaStrip({
  variant = "light",
  direction = "left",
}: SteelPanoramaStripProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<SVGGElement>(null);
  const fgLayerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const sign = direction === "left" ? -1 : 1;

      if (bgLayerRef.current) {
        gsap.fromTo(
          bgLayerRef.current,
          { x: sign < 0 ? 0 : -110 },
          {
            x: sign < 0 ? -110 : 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      }

      if (fgLayerRef.current) {
        gsap.fromTo(
          fgLayerRef.current,
          { x: sign < 0 ? 0 : -240 },
          {
            x: sign < 0 ? -240 : 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }

      const wheels = wrapRef.current!.querySelectorAll<SVGGElement>("[data-wheel]");
      if (wheels.length > 0) {
        gsap.to(wheels, {
          rotation: sign * 360,
          transformOrigin: "center center",
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [direction]);

  const isDark = variant === "dark";

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`w-full overflow-hidden border-y ${
        isDark
          ? "border-[var(--band-dark-border)] bg-[var(--band-dark-bg)]"
          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
      }`}
    >
      <div
        className="w-full min-w-[740px] sm:min-w-[1040px]"
        style={{
          color: isDark ? "var(--band-dark-secondary)" : "var(--ink-primary)",
        }}
      >
        <svg viewBox="0 0 1600 180" fill="none" className="block h-auto w-full">
          {/* Static architectural baseline */}
          <line x1="0" y1="164" x2="1600" y2="164" stroke="currentColor" strokeWidth="1.4" opacity="0.85" />
          {Array.from({ length: 64 }).map((_, i) => (
            <line
              key={i}
              x1={i * 25}
              y1="164"
              x2={i * 25 - 8}
              y2="174"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity="0.35"
            />
          ))}

          {/* BACKGROUND PARALLAX LAYER: Overhead Crane & Truss Rail */}
          <g ref={bgLayerRef} className="will-change-transform">
            <line x1="-120" y1="22" x2="1840" y2="22" stroke="currentColor" strokeWidth="1.1" opacity="0.35" />
            <line x1="-120" y1="32" x2="1840" y2="32" stroke="currentColor" strokeWidth="0.9" opacity="0.28" />
            {Array.from({ length: 58 }).map((_, i) => (
              <line
                key={i}
                x1={-100 + i * 32}
                y1="22"
                x2={-84 + i * 32}
                y2="32"
                stroke="currentColor"
                strokeWidth="0.8"
                opacity="0.3"
              />
            ))}
            {/* Overhead hoist trolley */}
            <g transform="translate(460, 32)">
              <rect x="0" y="0" width="58" height="16" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
              <line x1="16" y1="16" x2="16" y2="56" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              <line x1="42" y1="16" x2="42" y2="56" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              <path d="M8 56 H50 L42 68 H16 Z" stroke="var(--accent)" strokeWidth="1.5" />
              <rect x="-56" y="68" width="170" height="18" stroke="currentColor" strokeWidth="1.3" />
              <line x1="-56" y1="74" x2="114" y2="74" stroke="var(--accent)" strokeWidth="1.1" />
            </g>
            {/* Second overhead trolley */}
            <g transform="translate(1220, 32)">
              <rect x="0" y="0" width="58" height="16" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
              <line x1="16" y1="16" x2="16" y2="48" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              <line x1="42" y1="16" x2="42" y2="48" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              <path d="M8 48 H50 L42 60 H16 Z" stroke="var(--accent)" strokeWidth="1.5" />
            </g>
          </g>

          {/* FOREGROUND PARALLAX LAYER: Racks, Rebar, Flatbed Truck, Plates */}
          <g ref={fgLayerRef} className="will-change-transform">
            {/* Module 1: Cantilever WF Beam Rack */}
            <g transform="translate(40, 24)">
              <rect x="28" y="8" width="12" height="132" stroke="currentColor" strokeWidth="1.3" />
              <rect x="192" y="8" width="12" height="132" stroke="currentColor" strokeWidth="1.3" />
              {[36, 72, 108].map((y) => (
                <g key={y}>
                  <line x1="6" y1={y} x2="228" y2={y} stroke="currentColor" strokeWidth="1.2" />
                  <rect x="18" y={y - 16} width="196" height="14" stroke="currentColor" strokeWidth="1.1" />
                  <line x1="18" y1={y - 12} x2="214" y2={y - 12} stroke="var(--accent)" strokeWidth="1.3" />
                </g>
              ))}
            </g>

            {/* Module 2: Bundled Rebar End-Cross-Section Stack */}
            <g transform="translate(360, 48)">
              <rect x="0" y="96" width="180" height="18" stroke="currentColor" strokeWidth="1.3" />
              {[0, 1, 2].map((row) =>
                Array.from({ length: 7 - row }).map((_, col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={28 + col * 22 + row * 11}
                    cy={82 - row * 20}
                    r="9"
                    stroke={row === 2 ? "var(--accent)" : "currentColor"}
                    strokeWidth="1.2"
                  />
                ))
              )}
            </g>

            {/* Module 3: Flatbed Steel Delivery Truck with rotating wheels */}
            <g transform="translate(650, 42)">
              <rect x="8" y="42" width="218" height="18" stroke="var(--accent)" strokeWidth="1.5" />
              <line x1="8" y1="48" x2="226" y2="48" stroke="currentColor" strokeWidth="0.9" />
              <line x1="8" y1="54" x2="226" y2="54" stroke="currentColor" strokeWidth="0.9" />
              <rect x="20" y="64" width="180" height="32" stroke="currentColor" strokeWidth="1.4" />
              <path d="M200 44 H252 L272 68 V96 H200 V44 Z" stroke="currentColor" strokeWidth="1.4" />
              <path d="M210 52 H246 L260 68 H210 V52 Z" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              {[62, 152, 240].map((cx) => (
                <g key={cx} data-wheel="">
                  <circle cx={cx} cy="102" r="18" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx={cx} cy="102" r="6" stroke="var(--accent)" strokeWidth="1.4" />
                  <line x1={cx - 14} y1="102" x2={cx + 14} y2="102" stroke="currentColor" strokeWidth="1" />
                  <line x1={cx} y1="88" x2={cx} y2="116" stroke="currentColor" strokeWidth="1" />
                </g>
              ))}
            </g>

            {/* Module 4: Stacked Steel Plates & Wiremesh A-Frame */}
            <g transform="translate(1030, 32)">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect
                  key={i}
                  x={i * 4}
                  y={114 - i * 12}
                  width="138"
                  height="9"
                  stroke={i === 5 ? "var(--accent)" : "currentColor"}
                  strokeWidth="1.2"
                />
              ))}
              <g transform="translate(182, 6)">
                <rect x="0" y="0" width="144" height="124" stroke="currentColor" strokeWidth="1.3" />
                {[24, 48, 72, 96, 120].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="124" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
                ))}
                {[25, 50, 75, 100].map((y) => (
                  <line key={y} x1="0" y1={y} x2="144" y2={y} stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
                ))}
                <line x1="0" y1="0" x2="144" y2="124" stroke="var(--accent)" strokeWidth="1.2" opacity="0.8" />
              </g>
            </g>

            {/* Module 5: Extra Far-Right Cantilever Rack for Continuous Scroll Coverage */}
            <g transform="translate(1430, 24)">
              <rect x="24" y="8" width="12" height="132" stroke="currentColor" strokeWidth="1.3" />
              <rect x="184" y="8" width="12" height="132" stroke="currentColor" strokeWidth="1.3" />
              {[42, 84, 120].map((y) => (
                <g key={y}>
                  <line x1="4" y1={y} x2="216" y2={y} stroke="currentColor" strokeWidth="1.2" />
                  <rect x="18" y={y - 14} width="184" height="12" stroke="var(--accent)" strokeWidth="1.2" />
                </g>
              ))}
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

/** Sharp burnt-orange corner L-brackets (Video 4 f06 motif) */
export function CornerBrackets() {
  return (
    <>
      <span
        data-corner-bracket=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-6 w-6 origin-top-left border-l-[3px] border-t-[3px] border-[var(--accent)]"
      />
      <span
        data-corner-bracket=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 origin-bottom-left border-b-[3px] border-l-[3px] border-[var(--accent)]"
      />
      <span
        data-corner-bracket=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 origin-bottom-right border-b-[3px] border-r-[3px] border-[var(--accent)]"
      />
    </>
  );
}
