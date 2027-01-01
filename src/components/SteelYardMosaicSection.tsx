"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DELIVERY_RULES, YARD_CORNERS } from "@/data/catalog";
import { SteelSketchIcon } from "./Icons";

/**
 * Sections 8 & 9 with modern editorial scroll choreography:
 * - Section 8 (#gudang): Masked headline + counter-directional column scroll parallax
 *   + inner image zoom-out scrub + horizontal clip-path caption unveils.
 * - Section 9 (#aturan): Masked headline + architectural diagonal curtain image unveil
 *   + scrubbed parallax + staggered corner caption sweeps.
 */
export function SteelYardMosaicSection() {
  const yardRef = useRef<HTMLElement>(null);
  const rulesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      if (yardRef.current) {
        gsap.from("[data-yard-line]", {
          yPercent: 108,
          duration: 0.8,
          stagger: 0.1,
          ease: "power4.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: yardRef.current,
            start: "top 82%",
            once: true,
          },
        });

        // Counter-directional desktop column drift for spatial depth
        mm.add("(min-width: 1024px)", () => {
          gsap.fromTo(
            "[data-yard-col-left]",
            { y: 24 },
            {
              y: -22,
              ease: "none",
              scrollTrigger: {
                trigger: yardRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            "[data-yard-col-right]",
            { y: -16 },
            {
              y: 22,
              ease: "none",
              scrollTrigger: {
                trigger: yardRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        const imgs = yardRef.current.querySelectorAll<HTMLElement>("[data-yard-img]");
        imgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.14, yPercent: -6 },
            {
              scale: 1.0,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        const captions = yardRef.current.querySelectorAll<HTMLElement>(
          "[data-yard-caption]"
        );
        captions.forEach((cap) => {
          gsap.fromTo(
            cap,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 0.72,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: cap.parentElement,
                start: "top 80%",
                once: true,
              },
            }
          );
        });
      }

      if (rulesRef.current) {
        gsap.from("[data-rule-line]", {
          yPercent: 108,
          duration: 0.8,
          ease: "power4.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: rulesRef.current,
            start: "top 82%",
            once: true,
          },
        });

        gsap.fromTo(
          "[data-rule-card]",
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: rulesRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );

        const ruleImgs = rulesRef.current.querySelectorAll<HTMLElement>(
          "[data-rule-img]"
        );
        ruleImgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const [mainCorner, corner2, corner3, corner4, corner5] = YARD_CORNERS;
  const [rule1, rule2, rule3, rule4] = DELIVERY_RULES;

  return (
    <>
      {/* SECTION 8: Asymmetric Editorial Steel Yard Mosaic */}
      <section
        id="gudang"
        ref={yardRef}
        aria-labelledby="heading-gudang-baja"
        className="site-shell scroll-mt-[84px] py-[var(--section-gap)]"
      >
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:mb-8 md:mb-10 md:flex-row md:items-end md:gap-4">
          <h2
            id="heading-gudang-baja"
            className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            <span className="line-mask">
              <span data-yard-line="" className="block">
                Satu gudang,
              </span>
            </span>
            <span className="line-mask">
              <span data-yard-line="" className="block">
                lima rak utama.
              </span>
            </span>
          </h2>
          <p className="max-w-[32ch] text-sm leading-relaxed text-[var(--ink-secondary)] md:text-right">
            Lima sudut stok yang bisa kamu cek langsung atau tanyakan lewat
            WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-12">
          <div data-yard-col-left="" className="will-change-transform lg:col-span-7">
            <Link
              href={`/daftar-harga?kategori=${encodeURIComponent(mainCorner.priceGroup)}`}
              className="group relative block h-full min-h-[240px] overflow-hidden bg-[#0d1d17] active:opacity-90 sm:min-h-[320px] lg:min-h-[520px]"
            >
              <img
                data-yard-img=""
                src={mainCorner.image}
                alt={mainCorner.imageAlt}
                width={1344}
                height={756}
                loading="lazy"
                className="h-full w-full object-cover will-change-transform transition-opacity duration-300 group-hover:opacity-95"
              />
              <div
                data-yard-caption=""
                className="absolute bottom-0 left-0 flex max-w-[92%] items-stretch bg-[var(--bg-canvas)] sm:max-w-[88%]"
              >
                <div className="min-w-0 px-3.5 py-2.5 sm:px-5 sm:py-3.5">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] sm:text-base">
                    {mainCorner.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    {mainCorner.caption}
                  </p>
                </div>
                <span aria-hidden="true" className="diag-hatch-fine w-6 shrink-0 sm:w-8" />
              </div>
            </Link>
          </div>

          <div
            data-yard-col-right=""
            className="grid grid-cols-1 gap-3.5 will-change-transform sm:grid-cols-2 sm:gap-4 lg:col-span-5 lg:grid-cols-1"
          >
            {[corner2, corner3].map((corner) => (
              <Link
                key={corner.id}
                href={`/daftar-harga?kategori=${encodeURIComponent(corner.priceGroup)}`}
                className="group relative block min-h-[210px] overflow-hidden bg-[#0d1d17] active:opacity-90 sm:min-h-[235px]"
              >
                <img
                  data-yard-img=""
                  src={corner.image}
                  alt={corner.imageAlt}
                  width={1344}
                  height={756}
                  loading="lazy"
                  className="h-full w-full object-cover will-change-transform transition-opacity duration-300 group-hover:opacity-95"
                />
                <div
                  data-yard-caption=""
                  className="absolute bottom-0 left-0 flex max-w-[92%] items-stretch bg-[var(--bg-canvas)] sm:max-w-[88%]"
                >
                  <div className="min-w-0 px-3.5 py-2.5 sm:px-4 sm:py-3">
                    <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] sm:text-base">
                      {corner.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {corner.caption}
                    </p>
                  </div>
                  <span aria-hidden="true" className="diag-hatch-fine w-5 shrink-0 sm:w-7" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:mt-4 sm:grid-cols-2 sm:gap-4 lg:mt-8">
          {[corner4, corner5].map((corner) => (
            <Link
              key={corner.id}
              href={`/daftar-harga?kategori=${encodeURIComponent(corner.priceGroup)}`}
              className="group relative block min-h-[210px] overflow-hidden bg-[#0d1d17] active:opacity-90 sm:min-h-[260px] lg:min-h-[290px]"
            >
              <img
                data-yard-img=""
                src={corner.image}
                alt={corner.imageAlt}
                width={1344}
                height={756}
                loading="lazy"
                className="h-full w-full object-cover will-change-transform transition-opacity duration-300 group-hover:opacity-95"
              />
              <div
                data-yard-caption=""
                className="absolute bottom-0 left-0 flex max-w-[92%] items-stretch bg-[var(--bg-canvas)] sm:max-w-[88%]"
              >
                <div className="min-w-0 px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)] sm:text-base">
                    {corner.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    {corner.caption}
                  </p>
                </div>
                <span aria-hidden="true" className="diag-hatch-fine w-5 shrink-0 sm:w-7" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 9: Practical Steel Delivery & Tolerance Rules */}
      <section
        id="aturan"
        ref={rulesRef}
        aria-labelledby="heading-aturan-kirim"
        className="blueprint-grid scroll-mt-[84px] border-y border-[var(--border-hairline)] py-[var(--section-gap)]"
      >
        <div className="site-shell">
          <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:mb-8 md:mb-10 md:flex-row md:items-end md:gap-4">
            <h2
              id="heading-aturan-kirim"
              className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)]"
            >
              <span className="line-mask">
                <span data-rule-line="" className="block">
                  Aturan kirim yang jelas di depan.
                </span>
              </span>
            </h2>
            <p className="max-w-[34ch] text-sm leading-relaxed text-[var(--ink-secondary)] md:text-right">
              Biar tidak kaget soal panjang batang, truk masuk gang, atau
              perubahan harga pabrik.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Rule 1: Clean photo-above + card-below on phone (< sm), editorial overlay on sm+ */}
            <article
              data-rule-card=""
              className="relative flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:block sm:min-h-[340px] sm:bg-[#0d1d17] lg:col-span-7 lg:min-h-[470px]"
            >
              {rule1.image && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0d1d17] sm:aspect-auto sm:h-full">
                  <img
                    data-rule-img=""
                    src={rule1.image}
                    alt={rule1.imageAlt ?? rule1.title}
                    width={1344}
                    height={756}
                    loading="lazy"
                    className="h-full w-full object-cover brightness-90 will-change-transform sm:brightness-85"
                  />
                </div>
              )}
              <div className="flex items-stretch bg-[var(--bg-surface)] sm:absolute sm:bottom-0 sm:left-0 sm:max-w-[92%]">
                <div className="flex min-w-0 flex-1 items-center gap-3.5 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
                  <div className="min-w-0">
                    <h3 className="font-[family-name:var(--font-display)] text-base font-extrabold text-[var(--ink-primary)] sm:text-lg">
                      {rule1.title}
                    </h3>
                    <p className="mt-1 max-w-[44ch] text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {rule1.summary}
                    </p>
                  </div>
                  <SteelSketchIcon
                    kind={rule1.icon}
                    className="h-9 w-9 shrink-0 text-[var(--ink-primary)] sm:h-10 sm:w-10"
                  />
                </div>
                <span aria-hidden="true" className="hazard-stripe w-2 shrink-0 sm:w-2.5" />
              </div>
            </article>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-5 lg:flex lg:flex-col">
              {[rule2, rule3].map((rule) => (
                <article
                  key={rule.id}
                  data-rule-card=""
                  className="relative flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:block sm:min-h-[200px] sm:flex-1 sm:bg-[#0d1d17]"
                >
                  {rule.image && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0d1d17] sm:aspect-auto sm:h-full">
                      <img
                        data-rule-img=""
                        src={rule.image}
                        alt={rule.imageAlt ?? rule.title}
                        width={1344}
                        height={756}
                        loading="lazy"
                        className="h-full w-full object-cover brightness-90 will-change-transform sm:brightness-80"
                      />
                    </div>
                  )}
                  <div className="flex items-stretch bg-[var(--bg-surface)] sm:absolute sm:bottom-0 sm:left-0 sm:max-w-[92%]">
                    <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3.5">
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-display)] text-sm font-extrabold text-[var(--ink-primary)] sm:text-base">
                          {rule.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {rule.summary}
                        </p>
                      </div>
                      <SteelSketchIcon
                        kind={rule.icon}
                        className="h-8 w-8 shrink-0 text-[var(--ink-primary)] sm:h-9 sm:w-9"
                      />
                    </div>
                    <span aria-hidden="true" className="hazard-stripe w-2 shrink-0" />
                  </div>
                </article>
              ))}

              <article
                data-rule-card=""
                className="flex items-center justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4 sm:px-5 md:col-span-2 lg:col-span-1"
              >
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-extrabold text-[var(--ink-primary)]">
                    {rule4.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                    {rule4.summary}
                  </p>
                </div>
                <SteelSketchIcon
                  kind={rule4.icon}
                  className="h-9 w-9 shrink-0 text-[var(--ink-primary)] sm:h-10 sm:w-10"
                />
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
