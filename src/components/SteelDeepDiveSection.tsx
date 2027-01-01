"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STEEL_DEEP_DIVES, type SteelDeepDiveItem } from "@/data/catalog";
import { ArrowRightIcon } from "./Icons";
import { CornerBrackets } from "./ScrollRevealPrimitives";

function IsometricSteelSketch({ type }: { type: SteelDeepDiveItem["diagramType"] }) {
  if (type === "wf") {
    return (
      <svg
        viewBox="0 0 180 120"
        fill="none"
        aria-hidden="true"
        className="h-24 w-auto shrink-0 text-[var(--ink-primary)] sm:h-28"
      >
        <path
          d="M18 38 L92 14 L162 42 L88 66 Z"
          fill="var(--bg-paper)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M18 38 V48 L52 61 V90 L18 77 V87 L88 112 V102 L62 92 V64 L88 74 V66"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M88 66 L162 42 V52 L134 61 V88 L162 79 V89 L88 112"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M62 64 L134 40 V88 L62 112"
          stroke="var(--accent)"
          strokeWidth="1.3"
          opacity="0.7"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      aria-hidden="true"
      className="h-24 w-auto shrink-0 text-[var(--ink-primary)] sm:h-28"
    >
      {[
        { y1: 58, y2: 24 },
        { y1: 76, y2: 42 },
        { y1: 94, y2: 60 },
      ].map((bar, idx) => (
        <g key={idx}>
          <line
            x1="22"
            y1={bar.y1}
            x2="156"
            y2={bar.y2}
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="square"
            opacity="0.16"
          />
          <line x1="22" y1={bar.y1} x2="156" y2={bar.y2} stroke="currentColor" strokeWidth="1.6" />
          <circle cx="22" cy={bar.y1} r="5" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
        </g>
      ))}
      <ellipse
        cx="90"
        cy="60"
        rx="10"
        ry="24"
        transform="rotate(-14 90 60)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * Video 4 (f06) Deep-Dive Showcase Cards with modern masked headline reveal,
 * scroll-scrubbed horizontal photo curtain unveil, snapping corner L-brackets,
 * and scrubbed inner image parallax.
 */
export function SteelDeepDiveSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [blueprintMode, setBlueprintMode] = useState<Record<string, boolean>>({});

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-profil-line]", {
        yPercent: 108,
        duration: 0.8,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      const cards = sectionRef.current!.querySelectorAll<HTMLElement>("[data-dive-card]");
      cards.forEach((card) => {
        const media = card.querySelector<HTMLElement>("[data-dive-media]");
        const img = card.querySelector<HTMLElement>("[data-dive-img]");
        const brackets = card.querySelectorAll<HTMLElement>("[data-corner-bracket]");
        const specs = card.querySelectorAll<HTMLElement>("[data-dive-spec]");

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(0 0 0 18%)" },
            {
              clipPath: "inset(0 0 0 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                end: "top 32%",
                scrub: 0.5,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.14, yPercent: -6 },
            {
              scale: 1.0,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (brackets.length > 0) {
          gsap.fromTo(
            brackets,
            { scale: 0.2, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: "back.out(1.7)",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "top 76%",
                once: true,
              },
            }
          );
        }

        if (specs.length > 0) {
          gsap.fromTo(
            specs,
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 0.6,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: card,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="profil"
      ref={sectionRef}
      aria-labelledby="heading-profil-utama"
      className="blueprint-grid scroll-mt-[84px] border-b border-[var(--border-hairline)] py-[var(--section-gap)]"
    >
      <div className="site-shell">
        <div className="mb-7 flex flex-col items-start justify-between gap-3 sm:mb-10 md:flex-row md:items-end md:gap-4">
          <h2
            id="heading-profil-utama"
            className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            <span className="line-mask">
              <span data-profil-line="" className="block">
                Dua struktur utama,
              </span>
            </span>
            <span className="line-mask">
              <span data-profil-line="" className="block">
                langsung dari rak.
              </span>
            </span>
          </h2>
          <p className="max-w-[34ch] text-sm leading-relaxed text-[var(--ink-secondary)] md:text-right">
            Profil berat 12 meter dan besi tulangan SNI yang paling sering diminta
            kontraktor Bandung.
          </p>
        </div>

        <div className="flex flex-col gap-6 sm:gap-8">
          {STEEL_DEEP_DIVES.map((item) => {
            const showCrossSection = Boolean(blueprintMode[item.id]);
            return (
              <article
                key={item.id}
                data-dive-card=""
                className="relative grid grid-cols-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:grid-cols-12"
              >
                <CornerBrackets />

                <div className="flex flex-col justify-between p-4 sm:p-7 lg:col-span-5 lg:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-[family-name:var(--font-display)] text-[1.4rem] font-extrabold tracking-[-0.035em] text-[var(--ink-primary)] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {item.summary}
                        </p>
                      </div>
                      <div className="hidden sm:block">
                        <IsometricSteelSketch type={item.diagramType} />
                      </div>
                    </div>

                    <dl className="mt-5 grid grid-cols-2 border-l border-t border-[var(--border-hairline)] sm:mt-6">
                      {item.specs.map((spec) => (
                        <div
                          key={spec.label}
                          data-dive-spec=""
                          className={`min-w-0 border-b border-r border-[var(--border-hairline)] p-3 sm:p-4 ${
                            spec.featured
                              ? "bg-[#0d1d17] text-[#f4f7f5]"
                              : "bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                          }`}
                        >
                          <dt
                            className={`text-xs ${
                              spec.featured ? "text-[#a6b5ae]" : "text-[var(--ink-muted)]"
                            }`}
                          >
                            {spec.label}
                          </dt>
                          <dd className="tabular-nums mt-1 break-words font-[family-name:var(--font-display)] text-base font-extrabold tracking-[-0.03em] sm:text-xl">
                            {spec.value}
                          </dd>
                          <p
                            className={`mt-0.5 text-xs ${
                              spec.featured ? "text-[#cfd9d4]" : "text-[var(--ink-secondary)]"
                            }`}
                          >
                            {spec.sub}
                          </p>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-4 text-xs leading-relaxed text-[var(--ink-secondary)] sm:mt-5 sm:text-sm">
                      {item.closingNote}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <Link
                      href={`/daftar-harga?kategori=${encodeURIComponent(item.priceGroup)}`}
                      className="group inline-flex min-h-[46px] w-full items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.98] sm:w-auto"
                    >
                      <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)] sm:w-auto">
                        <span className="flex flex-1 items-center px-4 sm:flex-none">
                          Cek harga {item.title}
                        </span>
                        <span aria-hidden="true" className="diag-hatch-dark w-3 shrink-0" />
                        <span className="inline-flex w-11 shrink-0 items-center justify-center bg-[var(--accent)] px-3 text-[var(--accent-ink)] sm:w-auto">
                          <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </Link>

                    <button
                      type="button"
                      aria-pressed={showCrossSection}
                      onClick={() =>
                        setBlueprintMode((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      className="inline-flex min-h-[46px] w-full items-stretch border border-[var(--border-control)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] active:scale-[0.98] sm:w-auto"
                    >
                      <span className="flex flex-1 items-center justify-center px-4 sm:flex-none">
                        {showCrossSection ? "Lihat foto gudang" : "Lihat potongan dimensi"}
                      </span>
                      <span aria-hidden="true" className="diag-hatch-fine w-4 shrink-0 border-l border-[var(--border-hairline)]" />
                    </button>
                  </div>
                </div>

                <div
                  data-dive-media=""
                  className="relative aspect-[16/10] overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--band-dark-bg)] will-change-[clip-path] sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[440px] lg:border-l lg:border-t-0"
                >
                  <div className="absolute left-0 top-0 z-20 flex max-w-full flex-wrap items-stretch text-xs font-semibold">
                    <span className="bg-[#0d1d17] px-3 py-1.5 text-[#f4f7f5] sm:px-3.5 sm:py-2">
                      {item.badge}
                    </span>
                    <span className="bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--ink-primary)] sm:px-3.5 sm:py-2">
                      {item.tagNote}
                    </span>
                    <span aria-hidden="true" className="diag-hatch-fine hidden w-5 bg-[var(--bg-surface)] sm:block" />
                  </div>

                  {!showCrossSection ? (
                    <img
                      data-dive-img=""
                      src={item.image}
                      alt={item.imageAlt}
                      width={1344}
                      height={756}
                      loading="lazy"
                      className="h-full w-full object-cover will-change-transform"
                    />
                  ) : (
                    <div className="dark-diagonal-bg flex h-full w-full flex-col items-center justify-center p-8 text-[#f4f7f5]">
                      <svg
                        viewBox="0 0 420 240"
                        fill="none"
                        role="img"
                        aria-label={`Diagram penampang dimensi ${item.title}`}
                        className="h-auto w-full max-w-[380px]"
                      >
                        {item.diagramType === "wf" ? (
                          <>
                            <path
                              d="M110 34 H310 V58 H226 V182 H310 V206 H110 V182 H194 V58 H110 Z"
                              stroke="#f4f7f5"
                              strokeWidth="2"
                              fill="rgba(240,106,43,0.14)"
                            />
                            <path d="M84 34 V206 M78 34 H90 M78 206 H90" stroke="#f06a2b" strokeWidth="1.4" />
                            <text x="64" y="124" fill="#f06a2b" fontSize="12" fontWeight="700" textAnchor="end">
                              H: 100-400 mm
                            </text>
                            <path d="M110 18 H310 M110 12 V24 M310 12 V24" stroke="#a6b5ae" strokeWidth="1.2" />
                            <text x="210" y="13" fill="#cfd9d4" fontSize="11" textAnchor="middle">
                              Lebar Flens B: 50 - 200 mm
                            </text>
                            <text x="210" y="232" fill="#a6b5ae" fontSize="11" textAnchor="middle">
                              Panjang standar pabrik 12.000 mm
                            </text>
                          </>
                        ) : (
                          <>
                            <circle cx="130" cy="118" r="56" stroke="#f4f7f5" strokeWidth="2" fill="rgba(240,106,43,0.14)" />
                            <text x="130" y="122" fill="#f4f7f5" fontSize="13" fontWeight="700" textAnchor="middle">
                              Polos 6-25
                            </text>
                            <circle cx="290" cy="118" r="56" stroke="#f06a2b" strokeWidth="2.2" strokeDasharray="8 4" fill="rgba(240,106,43,0.12)" />
                            <circle cx="290" cy="118" r="46" stroke="#f4f7f5" strokeWidth="1.5" />
                            <text x="290" y="122" fill="#f4f7f5" fontSize="13" fontWeight="700" textAnchor="middle">
                              Ulir D10-D32
                            </text>
                            <text x="210" y="218" fill="#a6b5ae" fontSize="11" textAnchor="middle">
                              Standar SNI · Panjang utuh 12.000 mm per batang
                            </text>
                          </>
                        )}
                      </svg>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
