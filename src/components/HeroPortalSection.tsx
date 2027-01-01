"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_STRIPS, STORE_INFO } from "@/data/catalog";
import {
  PRICELIST_TABLES,
  STEEL_PRICE_GROUPS,
  TOTAL_PRICELIST_ITEMS,
  type SteelPriceGroup,
} from "@/data/pricelist";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MapPinIcon,
  PauseIcon,
  PlayIcon,
} from "./Icons";
import { SteelSelect, type SteelSelectOption } from "./SteelSelect";

const AUTO_CYCLE_MS = 5000;

const GROUP_OPTIONS: SteelSelectOption[] = STEEL_PRICE_GROUPS.map((group) => ({
  value: group,
  label: group === "Semua" ? "Semua 14 tabel baja" : group,
  code:
    group === "Semua"
      ? "14"
      : group === "Besi Beton"
        ? "SNI"
        : group === "Baja Profil"
          ? "WF"
          : group === "Pipa, Hollow & Plat"
            ? "PLT"
            : "ATAP",
}));

const TABLE_QUICK_OPTIONS: Array<{
  id: string;
  label: string;
  group: SteelPriceGroup;
  code: string;
}> = [
  { id: "baja-wf", label: "Baja Profil WF (100-400)", group: "Baja Profil", code: "WF" },
  { id: "besi-beton-ulir", label: "Besi Beton Ulir SNI", group: "Besi Beton", code: "SNI" },
  { id: "besi-beton-polos", label: "Besi Beton Polos SNI", group: "Besi Beton", code: "PLS" },
  { id: "baja-hbeam", label: "Baja Profil H-Beam", group: "Baja Profil", code: "HB" },
  { id: "hollow-galvanis", label: "Besi Hollow Galvanis", group: "Pipa, Hollow & Plat", code: "HLW" },
  { id: "pipa-besi", label: "Pipa Hitam & Galvanis", group: "Pipa, Hollow & Plat", code: "PPA" },
  { id: "plat-hitam-bordes", label: "Plat Hitam & Bordes", group: "Pipa, Hollow & Plat", code: "PLT" },
  { id: "wiremesh-bondek", label: "Wiremesh & Bondek", group: "Wiremesh & Baja Ringan", code: "MSH" },
  { id: "baja-ringan-spandek", label: "Baja Ringan & Spandek", group: "Wiremesh & Baja Ringan", code: "C75" },
];

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/** Small architectural hand-sketched WF I-Beam & Vernier Caliper vignette (Video 4 hero motif) */
function HeroSteelSketchSvg() {
  return (
    <svg
      viewBox="0 0 116 68"
      fill="none"
      aria-hidden="true"
      className="h-14 w-auto shrink-0 text-[var(--ink-primary)]"
    >
      <path
        d="M8 10 H44 V18 H31 V48 H44 V56 H8 V48 H21 V18 H8 V10 Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M21 24 H31 M21 33 H31 M21 42 H31"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />
      <line x1="4" y1="62" x2="48" y2="62" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="84" cy="34" r="20" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="84" cy="34" r="14" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="68" y1="22" x2="100" y2="46" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
      <line x1="100" y1="22" x2="68" y2="46" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
      <path d="M62 60 H106 M62 56 V64 M106 56 V64" stroke="var(--accent)" strokeWidth="1.3" />
    </svg>
  );
}

/**
 * Video 2 + Video 4 Hero Section:
 * - Auto-cycling 5-strip interactive steel warehouse gallery (5s interval + hover/focus pause
 *   + explicit Jeda/Putar control per R-39 + live progress bar on active caption notch).
 * - Custom sharp architectural SteelSelect dropdowns (no native OS select menus).
 * - Kinetic masked headline entrance + scroll-linked hero frame depth choreography.
 */
export function HeroPortalSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<SteelPriceGroup | "Semua">(
    "Semua"
  );
  const [selectedTableId, setSelectedTableId] = useState<string>(
    TABLE_QUICK_OPTIONS[0].id
  );

  const heroSectionRef = useRef<HTMLElement>(null);
  const galleryFrameRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const activeStrip = HERO_STRIPS[activeIndex] ?? HERO_STRIPS[0];
  const isAutoStopped = reducedMotion || autoPaused || hoverPaused;

  // Auto-cycle 5 hero strips every 5 seconds unless paused/hovered/reducedMotion
  useEffect(() => {
    if (isAutoStopped) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_STRIPS.length);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoStopped, activeIndex]);

  const matchingTables =
    selectedGroup === "Semua"
      ? TABLE_QUICK_OPTIONS
      : TABLE_QUICK_OPTIONS.filter((t) => t.group === selectedGroup);

  const effectiveTable =
    matchingTables.find((t) => t.id === selectedTableId) ?? matchingTables[0];

  const tableOptions: SteelSelectOption[] = matchingTables.map((opt) => ({
    value: opt.id,
    label: opt.label,
    code: opt.code,
  }));

  const activeGroupCode =
    GROUP_OPTIONS.find((g) => g.value === selectedGroup)?.code ?? "14";

  const targetHref =
    selectedGroup === "Semua"
      ? `/daftar-harga#${effectiveTable.id}`
      : `/daftar-harga?kategori=${encodeURIComponent(selectedGroup)}#${effectiveTable.id}`;

  // Modern hero entrance & scroll-linked parallax depth
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion || !heroSectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 108,
        duration: 0.85,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "transform",
      });

      if (galleryFrameRef.current) {
        gsap.fromTo(
          galleryFrameRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: 0.985,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, heroSectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="gerbang"
      ref={heroSectionRef}
      aria-label="Beranda PD Saudara Toko Besi dan Baja Bandung"
      className="w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      {/* TOP: Edge-to-Edge Auto-Cycling Interactive 5-Strip Steel Gallery */}
      <div
        className="w-full overflow-hidden bg-[var(--bg-canvas)] px-1.5 pt-2 sm:px-2"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        {/* Desktop & Tablet md+: 5 horizontal strips side-by-side */}
        <div
          ref={galleryFrameRef}
          className="hidden h-[clamp(360px,52svh,520px)] w-full gap-1.5 will-change-transform md:flex"
        >
          {HERO_STRIPS.map((strip, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={strip.id}
                className={`relative overflow-hidden bg-[var(--band-dark-bg)] transition-[flex-grow] duration-[var(--dur-slow)] ease-[var(--ease-architectural)] ${
                  isActive ? "flex-[6.4]" : "flex-[0.78]"
                }`}
              >
                <img
                  src={strip.image}
                  alt={strip.imageAlt}
                  width={1344}
                  height={756}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  loading="eager"
                  decoding={idx === 0 ? "sync" : "async"}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                    isActive ? "scale-100 brightness-95" : "scale-105 brightness-60"
                  }`}
                />

                {!isActive ? (
                  <button
                    type="button"
                    aria-expanded={false}
                    aria-label={`Tampilkan foto ${strip.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className="group absolute inset-0 flex flex-col items-start justify-between p-0 text-left"
                  >
                    <span className="tabular-nums relative inline-flex h-11 w-11 items-center justify-center bg-[#0d1d17] font-[family-name:var(--font-display)] text-sm font-bold text-[#f4f7f5] transition-colors group-hover:bg-[var(--accent)]">
                      {strip.code}
                      <span
                        aria-hidden="true"
                        className="diag-hatch-dark absolute bottom-0 right-0 h-3.5 w-3.5"
                      />
                    </span>

                    <span className="vertical-steel-label mb-5 ml-3 font-[family-name:var(--font-display)] text-sm font-bold tracking-[-0.01em] text-[#f4f7f5] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                      {strip.shortLabel}
                    </span>
                  </button>
                ) : (
                  <>
                    <div className="absolute left-0 top-0 z-10 flex items-center">
                      <span className="tabular-nums relative inline-flex h-11 w-11 items-center justify-center bg-[var(--accent)] font-[family-name:var(--font-display)] text-sm font-bold text-[var(--accent-ink)]">
                        {strip.code}
                        <span
                          aria-hidden="true"
                          className="diag-hatch-dark absolute bottom-0 right-0 h-3.5 w-3.5"
                        />
                      </span>

                      {!reducedMotion && (
                        <button
                          type="button"
                          aria-pressed={autoPaused}
                          aria-label={
                            autoPaused
                              ? "Putar pergantian foto otomatis"
                              : "Jeda pergantian foto otomatis"
                          }
                          onClick={() => setAutoPaused((prev) => !prev)}
                          className="inline-flex h-11 items-center gap-1.5 bg-[#0d1d17]/88 px-3 text-xs font-semibold text-[#f4f7f5] transition-colors hover:bg-[#0d1d17]"
                        >
                          {autoPaused ? (
                            <>
                              <PlayIcon className="h-3 w-3 shrink-0 text-[#f06a2b]" />
                              <span>Putar</span>
                            </>
                          ) : (
                            <>
                              <PauseIcon className="h-3 w-3 shrink-0 text-[#f06a2b]" />
                              <span>Jeda</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {/* Signature crisp white bottom-left caption notch + live 5s progress bar */}
                    <div className="absolute bottom-0 left-0 flex items-stretch bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                      <div className="relative px-5 py-3.5">
                        <p className="font-[family-name:var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                          {strip.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                          {strip.caption}
                        </p>
                        {!reducedMotion && (
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--border-hairline)]"
                          >
                            <div
                              key={strip.id}
                              className={`hero-strip-progress h-full w-full bg-[var(--accent)] ${
                                isAutoStopped ? "hero-strip-progress-paused" : ""
                              }`}
                            />
                          </div>
                        )}
                      </div>
                      <span aria-hidden="true" className="hazard-stripe w-2.5 shrink-0" />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile (< md): Clean photo aspect ratio + caption strip below (never obscuring image) + named touch tabs */}
        <div className="md:hidden">
          <div className="relative aspect-[16/10] min-h-[210px] max-h-[300px] w-full overflow-hidden bg-[var(--band-dark-bg)]">
            <img
              src={activeStrip.image}
              alt={activeStrip.imageAlt}
              width={1344}
              height={756}
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
            <div className="absolute left-0 top-0 flex items-center">
              <span className="tabular-nums inline-flex h-11 w-11 items-center justify-center bg-[var(--accent)] font-[family-name:var(--font-display)] text-sm font-bold text-[var(--accent-ink)]">
                {activeStrip.code}
              </span>
              {!reducedMotion && (
                <button
                  type="button"
                  aria-pressed={autoPaused}
                  aria-label={
                    autoPaused
                      ? "Putar pergantian foto otomatis"
                      : "Jeda pergantian foto otomatis"
                  }
                  onClick={() => setAutoPaused((prev) => !prev)}
                  className="inline-flex h-11 items-center gap-1.5 bg-[#0d1d17]/90 px-3 text-xs font-semibold text-[#f4f7f5] active:bg-[#0d1d17]"
                >
                  {autoPaused ? (
                    <>
                      <PlayIcon className="h-3 w-3 text-[#f06a2b]" />
                      <span>Putar</span>
                    </>
                  ) : (
                    <>
                      <PauseIcon className="h-3 w-3 text-[#f06a2b]" />
                      <span>Jeda</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <span className="tabular-nums absolute right-0 top-0 bg-[#0d1d17]/88 px-2.5 py-1.5 text-[0.7rem] font-bold text-[#f4f7f5]">
              {activeStrip.code} / 0{HERO_STRIPS.length}
            </span>
          </div>

          {/* Caption bar placed cleanly below image so mobile photography breathes */}
          <div className="flex items-stretch border-x border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]">
            <div className="relative min-w-0 flex-1 px-3.5 py-2.5">
              <p className="font-[family-name:var(--font-display)] text-sm font-bold leading-snug text-[var(--ink-primary)]">
                {activeStrip.title}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-[var(--ink-secondary)]">
                {activeStrip.caption}
              </p>
              {!reducedMotion && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--border-hairline)]"
                >
                  <div
                    key={activeStrip.id}
                    className={`hero-strip-progress h-full w-full bg-[var(--accent)] ${
                      isAutoStopped ? "hero-strip-progress-paused" : ""
                    }`}
                  />
                </div>
              )}
            </div>
            <span aria-hidden="true" className="hazard-stripe w-2 shrink-0" />
          </div>

          {/* Scrollable named touch tabs with visible next-tab peek */}
          <div
            role="tablist"
            aria-label="Pilih foto lini baja"
            className="mobile-scroll-strip mt-2 flex gap-1.5 overflow-x-auto pb-0.5"
          >
            {HERO_STRIPS.map((strip, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={strip.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className="tabular-nums inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border px-3 text-xs font-bold transition-colors active:scale-[0.97]"
                  style={{
                    backgroundColor: selected ? "var(--pill-bg)" : "var(--bg-paper)",
                    color: selected ? "var(--pill-ink)" : "var(--ink-primary)",
                    borderColor: selected ? "var(--pill-bg)" : "var(--border-hairline)",
                  }}
                >
                  <span
                    className={
                      selected ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                    }
                  >
                    {strip.code}
                  </span>
                  <span>{strip.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* BOTTOM: Pure Crisp White Two-Column Editorial Split */}
      <div className="site-shell py-6 sm:py-9 lg:py-12">
        <div className="grid grid-cols-1 items-end gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,6.4vw,4.15rem)] font-extrabold leading-[1] tracking-[-0.045em] text-[var(--ink-primary)]">
              <span className="line-mask">
                <span data-hero-line="" className="block">
                  Besi pas ukurannya,
                </span>
              </span>
              <span className="line-mask">
                <span data-hero-line="" className="block">
                  proyek tinggal{" "}
                  <span className="marker-underline">jalan.</span>
                </span>
              </span>
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 sm:mt-5">
              <p className="max-w-[40ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]">
                Toko besi dan baja di Sukajadi, Bandung. Cek ukuran, tanya stok
                hari ini, armada antar sampai lokasi.
              </p>
              <div className="hidden sm:block">
                <HeroSteelSketchSvg />
              </div>
            </div>
          </div>

          {/* Right: Custom Architectural SteelSelect Dropdowns + Chamfered CTA */}
          <div className="lg:col-span-6 lg:pl-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <SteelSelect
                id="hero-group-select"
                label="Kategori baja"
                badgeText={activeGroupCode}
                value={selectedGroup}
                options={GROUP_OPTIONS}
                onChange={(val) => {
                  const next = val as SteelPriceGroup | "Semua";
                  setSelectedGroup(next);
                  const firstMatch =
                    next === "Semua"
                      ? TABLE_QUICK_OPTIONS[0]
                      : TABLE_QUICK_OPTIONS.find((t) => t.group === next);
                  if (firstMatch) setSelectedTableId(firstMatch.id);
                }}
              />

              <SteelSelect
                id="hero-table-select"
                label="Langsung ke tabel"
                badgeText={effectiveTable.code}
                value={effectiveTable.id}
                options={tableOptions}
                onChange={(val) => setSelectedTableId(val)}
              />
            </div>

            <Link
              href={targetHref}
              className="group mt-3 inline-flex min-h-[52px] w-full items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.99]"
            >
              <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                <span className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3.5 sm:px-5">
                  <span className="truncate">
                    Buka daftar harga ({TOTAL_PRICELIST_ITEMS} produk)
                  </span>
                  <span className="tabular-nums hidden shrink-0 text-xs opacity-75 sm:inline">
                    {PRICELIST_TABLES.length} tabel
                  </span>
                </span>
                <span aria-hidden="true" className="diag-hatch-dark w-3.5 shrink-0 sm:w-4" />
                <span className="inline-flex w-12 shrink-0 items-center justify-center bg-[var(--accent)] text-[var(--accent-ink)]">
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[var(--ink-secondary)]">
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span className="break-words">{STORE_INFO.shortAddress}</span>
              </span>
              <a
                href={STORE_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1 font-semibold text-[var(--ink-primary)] underline underline-offset-4 hover:text-[var(--accent)] active:opacity-75"
              >
                <span>Buka di Google Maps</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
