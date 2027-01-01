"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STEEL_SHOWCASE_PANELS } from "@/data/catalog";
import { ArrowRightIcon, ChevronDownIcon } from "./Icons";

/**
 * Video 4 (f07) 4-strip full-bleed photo showcase with vertical shutter clip-path
 * reveal cascading across strips 1..4 and masked headline rise.
 */
export function SteelShowcaseSection() {
  const [activeId, setActiveId] = useState<string>(STEEL_SHOWCASE_PANELS[1].id);
  const sectionRef = useRef<HTMLElement>(null);

  const activePanel =
    STEEL_SHOWCASE_PANELS.find((p) => p.id === activeId) ??
    STEEL_SHOWCASE_PANELS[0];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-produk-line]", {
        yPercent: 108,
        duration: 0.8,
        ease: "power4.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Vertical architectural shutter unveil cascading across the 4 strips
      gsap.fromTo(
        "[data-strip-panel]",
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="produk"
      ref={sectionRef}
      aria-labelledby="heading-produk-baja"
      className="site-shell scroll-mt-[84px] py-[var(--section-gap)]"
    >
      <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:mb-8 md:mb-10 md:flex-row md:items-end md:gap-4">
        <h2
          id="heading-produk-baja"
          className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)]"
        >
          <span className="line-mask">
            <span data-produk-line="" className="block">
              Dari fondasi sampai rangka atap.
            </span>
          </span>
        </h2>
        <p className="max-w-[34ch] text-sm leading-relaxed text-[var(--ink-secondary)] md:text-right">
          Empat lini stok utama di gudang kami. Pilih satu kategori untuk melihat
          rinciannya.
        </p>
      </div>

      {/* Desktop lg+: 4 full-bleed sharp strips */}
      <div className="hidden gap-2 lg:flex lg:h-[490px]">
        {STEEL_SHOWCASE_PANELS.map((panel) => {
          const isActive = activeId === panel.id;
          return (
            <div
              key={panel.id}
              data-strip-panel=""
              className={`relative overflow-hidden bg-[#0d1d17] transition-[flex-grow] duration-[var(--dur-slow)] ease-[var(--ease-architectural)] ${
                isActive ? "flex-[4.8]" : "flex-[1.15]"
              }`}
            >
              <img
                src={panel.image}
                alt={panel.imageAlt}
                width={1344}
                height={756}
                loading="lazy"
                className={`h-full w-full object-cover transition-all duration-700 ${
                  isActive ? "scale-100 brightness-90" : "scale-105 brightness-50"
                }`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1d17]/92 via-[#0d1d17]/20 to-transparent"
              />

              {!isActive ? (
                <button
                  type="button"
                  aria-expanded={false}
                  aria-label={`Pilih kategori ${panel.title}`}
                  onClick={() => setActiveId(panel.id)}
                  className="group absolute inset-0 flex flex-col items-start justify-between p-0 text-left"
                >
                  <span className="tabular-nums relative inline-flex h-11 w-11 items-center justify-center bg-[#0d1d17] font-[family-name:var(--font-display)] text-sm font-bold text-[#f4f7f5] transition-colors group-hover:bg-[var(--accent)]">
                    {panel.code}
                    <span
                      aria-hidden="true"
                      className="diag-hatch-dark absolute bottom-0 right-0 h-3.5 w-3.5"
                    />
                  </span>

                  <span className="p-5 font-[family-name:var(--font-display)] text-xl font-bold leading-tight tracking-[-0.025em] text-[#f4f7f5]">
                    {panel.shortLabel}
                  </span>
                </button>
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="tabular-nums relative inline-flex h-11 w-11 items-center justify-center bg-[var(--accent)] font-[family-name:var(--font-display)] text-sm font-bold text-[var(--accent-ink)]">
                      {panel.code}
                      <span
                        aria-hidden="true"
                        className="diag-hatch-dark absolute bottom-0 right-0 h-3.5 w-3.5"
                      />
                    </span>

                    <div className="flex gap-1.5 p-4">
                      {panel.specs.map((spec) => (
                        <span
                          key={spec.label}
                          className="tabular-nums bg-[#0d1d17]/88 px-3 py-1.5 text-xs font-semibold text-[#f4f7f5]"
                        >
                          {spec.value}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.03em] text-[#f4f7f5] sm:text-3xl">
                      {panel.title}
                    </h3>
                    <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-[#dce5e0]">
                      {panel.subtitle}
                    </p>
                    <p className="mt-2 text-xs text-[#a6b5ae]">{panel.note}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop bottom action strip */}
      <div className="mt-4 hidden items-center justify-between border-t border-[var(--border-hairline)] pt-4 lg:flex">
        <p className="text-sm text-[var(--ink-secondary)]">
          Dipilih:{" "}
          <strong className="font-bold text-[var(--ink-primary)]">
            {activePanel.title}
          </strong>{" "}
          ({activePanel.code} dari {STEEL_SHOWCASE_PANELS.length})
        </p>

        <Link
          href={`/daftar-harga?kategori=${encodeURIComponent(activePanel.priceGroup)}`}
          className="group inline-flex min-h-[46px] items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.98]"
        >
          <span className="chamfer-btn inline-flex items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
            <span className="inline-flex items-center px-4">
              Lihat daftar harga {activePanel.shortLabel}
            </span>
            <span aria-hidden="true" className="diag-hatch-dark w-3" />
            <span className="inline-flex items-center justify-center bg-[var(--accent)] px-3 text-[var(--accent-ink)]">
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>
      </div>

      {/* Tablet (md to < lg): Dedicated 2x2 architectural card grid (no stretched accordion!) */}
      <div className="hidden gap-4 md:grid md:grid-cols-2 lg:hidden">
        {STEEL_SHOWCASE_PANELS.map((panel) => (
          <article
            key={panel.id}
            className="flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d1d17]">
              <img
                src={panel.image}
                alt={panel.imageAlt}
                width={1344}
                height={756}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="tabular-nums absolute left-0 top-0 inline-flex h-10 w-10 items-center justify-center bg-[var(--accent)] font-[family-name:var(--font-display)] text-sm font-bold text-[var(--accent-ink)]">
                {panel.code}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.025em] text-[var(--ink-primary)]">
                  {panel.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {panel.subtitle}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {panel.specs.map((spec) => (
                    <span
                      key={spec.label}
                      className="tabular-nums border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      {spec.label}: {spec.value}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/daftar-harga?kategori=${encodeURIComponent(panel.priceGroup)}`}
                className="group mt-5 inline-flex min-h-[46px] w-full items-stretch text-sm font-semibold active:scale-[0.98]"
              >
                <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                  <span className="flex flex-1 items-center px-4">
                    Lihat harga {panel.shortLabel}
                  </span>
                  <span aria-hidden="true" className="diag-hatch-dark w-3 shrink-0" />
                  <span className="inline-flex w-11 shrink-0 items-center justify-center bg-[var(--accent)] text-[var(--accent-ink)]">
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Phone (< md): Clean sharp vertical accordion */}
      <div className="flex flex-col gap-2.5 md:hidden">
        {STEEL_SHOWCASE_PANELS.map((panel) => {
          const isActive = activeId === panel.id;
          return (
            <article
              key={panel.id}
              className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            >
              <button
                type="button"
                aria-expanded={isActive}
                aria-controls={`steel-mobile-body-${panel.id}`}
                onClick={() => setActiveId(panel.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors active:bg-[var(--bg-paper)]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={`tabular-nums inline-flex h-8 w-8 shrink-0 items-center justify-center font-[family-name:var(--font-display)] text-xs font-bold ${
                      isActive
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "bg-[var(--bg-surface-alt)] text-[var(--ink-primary)]"
                    }`}
                  >
                    {panel.code}
                  </span>
                  <span className="truncate font-[family-name:var(--font-display)] text-[0.98rem] font-bold text-[var(--ink-primary)]">
                    {panel.title}
                  </span>
                </span>
                <ChevronDownIcon
                  className={`h-4 w-4 shrink-0 text-[var(--ink-secondary)] transition-transform duration-200 ${
                    isActive ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isActive && (
                <div
                  id={`steel-mobile-body-${panel.id}`}
                  className="border-t border-[var(--border-hairline)] p-3.5"
                >
                  <img
                    src={panel.image}
                    alt={panel.imageAlt}
                    width={1344}
                    height={756}
                    loading="lazy"
                    className="aspect-[16/10] h-auto w-full object-cover"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {panel.subtitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {panel.specs.map((spec) => (
                      <span
                        key={spec.label}
                        className="tabular-nums border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {spec.label}: {spec.value}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/daftar-harga?kategori=${encodeURIComponent(panel.priceGroup)}`}
                    className="mt-4 inline-flex min-h-[46px] w-full items-stretch text-sm font-semibold active:scale-[0.98]"
                  >
                    <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                      <span className="flex flex-1 items-center px-4">
                        Lihat harga {panel.shortLabel}
                      </span>
                      <span aria-hidden="true" className="diag-hatch-dark w-3 shrink-0" />
                      <span className="inline-flex w-11 shrink-0 items-center justify-center bg-[var(--accent)] text-[var(--accent-ink)]">
                        <ArrowRightIcon className="h-4 w-4" />
                      </span>
                    </span>
                  </Link>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
