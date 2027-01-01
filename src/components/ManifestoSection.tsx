"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToSection } from "./SmoothScrollProvider";
import { STORE_INFO } from "@/data/catalog";

const MANIFESTO_TEXT =
  "Baja yang lurus bikin tukang tenang. Di PD Saudara, diameter besi beton, ketebalan plat, dan panjang batang disebutkan di depan sebelum armada keluar dari Sukajadi.";

const WORDS = MANIFESTO_TEXT.split(" ");

/** Scroll-scrubbed live blueprint diagram (draws forward & undraws smoothly with scroll) */
function SteelFrameBlueprintSvg() {
  return (
    <figure
      data-bp-card=""
      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 will-change-transform sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 text-xs text-[var(--ink-muted-surface)]">
        <span className="font-semibold text-[var(--ink-primary)]">
          Sambungan Portal WF
        </span>
        <span className="tabular-nums">Sketsa Teknis</span>
      </div>

      <svg
        viewBox="0 0 460 330"
        fill="none"
        role="img"
        aria-label="Diagram garis teknis sambungan kolom baja WF, balok rafter, plat sambung baut M16, dan angkur fondasi"
        className="h-auto w-full text-[var(--ink-primary)]"
      >
        <line
          x1="126"
          y1="20"
          x2="126"
          y2="296"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="6 4"
          opacity="0.35"
        />
        <line data-bp-draw="" x1="48" y1="286" x2="412" y2="286" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />

        <rect data-bp-draw="" x="96" y="64" width="60" height="210" stroke="currentColor" strokeWidth="1.8" />
        <line data-bp-draw="" x1="108" y1="64" x2="108" y2="274" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
        <line data-bp-draw="" x1="144" y1="64" x2="144" y2="274" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />

        <path data-bp-draw="" d="M156 76 L374 34 L382 72 L156 116 Z" stroke="currentColor" strokeWidth="1.8" />
        <line data-bp-draw="" x1="156" y1="86" x2="376" y2="44" stroke="currentColor" strokeWidth="1" opacity="0.65" />
        <line data-bp-draw="" x1="156" y1="106" x2="380" y2="63" stroke="currentColor" strokeWidth="1" opacity="0.65" />

        <path
          data-bp-draw=""
          d="M156 116 L236 100 L156 162 Z"
          fill="var(--accent)"
          fillOpacity="0.14"
          stroke="var(--accent)"
          strokeWidth="1.6"
        />
        <rect
          data-bp-draw=""
          x="150"
          y="70"
          width="10"
          height="94"
          fill="var(--accent)"
          fillOpacity="0.22"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        {[82, 102, 122, 144].map((cy) => (
          <circle key={cy} data-bp-bolt="" cx="155" cy={cy} r="3.2" fill="var(--accent)" />
        ))}

        <rect data-bp-draw="" x="74" y="274" width="104" height="12" stroke="currentColor" strokeWidth="1.8" />
        <path data-bp-draw="" d="M88 270 V312 H78 M164 270 V312 H174" stroke="var(--accent)" strokeWidth="1.8" />
        <path data-bp-draw="" d="M274 52 L271 36 L290 32 L293 48" stroke="currentColor" strokeWidth="1.6" />

        <g fontSize="11" fontFamily="var(--font-body)" fill="currentColor">
          <path data-bp-draw="" d="M294 38 L322 18 H424" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
          <text x="326" y="14" fontWeight="600">
            Rafter WF &amp; CNP
          </text>

          <path data-bp-draw="" d="M210 126 L262 142 H424" stroke="var(--accent)" strokeWidth="1" />
          <text x="266" y="136" fontWeight="600" fill="var(--accent)">
            Plat Sambung &amp; Baut M16
          </text>
          <text x="266" y="154" opacity="0.78">
            Plat hitam 8-10 mm
          </text>

          <path data-bp-draw="" d="M156 208 H262" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
          <text x="266" y="204" fontWeight="600">
            Kolom WF 150 - 300
          </text>
          <text x="266" y="220" opacity="0.78">
            Panjang 12 meter
          </text>

          <path data-bp-draw="" d="M174 302 L262 302" stroke="var(--accent)" strokeWidth="1" />
          <text x="266" y="298" fontWeight="600">
            Baseplate &amp; Angkur L
          </text>
        </g>
      </svg>
    </figure>
  );
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current || !wordsContainerRef.current) return;

    const wordEls =
      wordsContainerRef.current.querySelectorAll<HTMLElement>("[data-word]");
    const drawPaths = sectionRef.current.querySelectorAll<SVGGeometryElement>(
      "[data-bp-draw]"
    );

    const ctx = gsap.context(() => {
      // Scrubbed kinetic word-by-word highlight + subtle vertical lift
      gsap.fromTo(
        wordEls,
        { opacity: 0.14, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 56%",
            scrub: 0.45,
          },
        }
      );

      // Live scroll-scrubbed architectural blueprint drafting
      drawPaths.forEach((el) => {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(drawPaths, {
        strokeDashoffset: 0,
        stagger: 0.03,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "center 45%",
          scrub: 0.5,
        },
      });

      // Subtle scrubbed parallax depth on blueprint card
      gsap.fromTo(
        "[data-bp-card]",
        { y: 24 },
        {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-label="Cara kerja PD Saudara"
      className="scroll-mt-[84px] border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-[var(--section-gap)]"
    >
      <div className="site-shell grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-8 lg:gap-12">
        <div className="md:col-span-6 lg:col-span-7">
          <p
            ref={wordsContainerRef}
            className="font-[family-name:var(--font-display)] text-[clamp(1.42rem,4.3vw,2.85rem)] font-bold leading-[1.22] tracking-[-0.035em] text-[var(--ink-primary)]"
          >
            {WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-word=""
                className="inline-block will-change-[opacity,transform]"
              >
                {word}
                {idx < WORDS.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </p>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:pt-5">
            <p className="text-xs text-[var(--ink-muted)]">
              {STORE_INFO.name} · {STORE_INFO.shortAddress}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("#profil")}
              className="inline-flex min-h-[44px] w-full items-center justify-center border border-[var(--border-strong)] bg-transparent px-4 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--pill-bg)] hover:text-[var(--pill-ink)] active:scale-[0.98] sm:w-auto"
            >
              Lihat spesifikasi profil utama
            </button>
          </div>
        </div>

        <div className="md:col-span-6 lg:col-span-5">
          <SteelFrameBlueprintSvg />
        </div>
      </div>
    </section>
  );
}
