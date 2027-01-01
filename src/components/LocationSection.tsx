"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORE_INFO } from "@/data/catalog";
import { ArrowRightIcon, CheckIcon, CopyIcon, MapPinIcon } from "./Icons";

/**
 * Architectural Block Map SVG illustrating Jl. Prof. drg. Soeria Soemantri No.43,
 * Sukawarna, Kec. Sukajadi, Bandung with live scroll-scrubbed route draw.
 */
function SukajadiBlueprintMapSvg() {
  return (
    <svg
      viewBox="0 0 560 390"
      fill="none"
      role="img"
      aria-label="Sketsa blok lokasi PD Saudara di Jalan Prof. drg. Soeria Soemantri Nomor 43, Sukajadi, Bandung"
      className="h-full w-full text-[var(--ink-primary)]"
    >
      <defs>
        <pattern
          id="map-orange-hatch"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(42)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="10"
            stroke="var(--accent)"
            strokeWidth="2.4"
            opacity="0.72"
          />
        </pattern>
      </defs>

      <path
        d="M0 156 H560 M0 184 H560 M216 0 V390 M246 0 V390 M420 0 V390 M450 0 V390"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <line x1="0" y1="306" x2="560" y2="306" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
      <line x1="0" y1="326" x2="560" y2="326" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />

      <rect x="28" y="24" width="160" height="106" fill="url(#map-orange-hatch)" stroke="currentColor" strokeWidth="1.3" />
      <rect x="28" y="206" width="160" height="80" stroke="currentColor" strokeWidth="1.2" />
      <rect x="270" y="206" width="124" height="80" fill="url(#map-orange-hatch)" stroke="currentColor" strokeWidth="1.3" />
      <rect x="476" y="24" width="64" height="106" fill="url(#map-orange-hatch)" stroke="currentColor" strokeWidth="1.2" />
      <rect x="476" y="206" width="64" height="80" stroke="currentColor" strokeWidth="1.2" />
      <rect x="270" y="344" width="124" height="36" stroke="currentColor" strokeWidth="1.1" />

      <rect
        x="266"
        y="24"
        width="134"
        height="112"
        fill="var(--bg-surface)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="278"
        y="36"
        width="110"
        height="40"
        fill="url(#map-orange-hatch)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <rect
        x="278"
        y="84"
        width="110"
        height="40"
        fill="url(#map-orange-hatch)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />

      <path
        data-map-route=""
        d="M540 170 H435 V110 H400"
        stroke="var(--accent)"
        strokeWidth="3.2"
      />

      <g data-map-pin="">
        <circle cx="386" cy="110" r="14" fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="386" cy="110" r="5" fill="var(--accent)" />
      </g>

      <text x="24" y="174" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="var(--font-body)">
        Jl. Prof. drg. Soeria Soemantri
      </text>
      <text x="266" y="174" fill="currentColor" fontSize="10" fontWeight="600" fontFamily="var(--font-body)" opacity="0.78">
        Sukawarna · Sukajadi
      </text>
      <text
        x="439"
        y="290"
        fill="currentColor"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-body)"
        transform="rotate(-90 439 290)"
      >
        Arah Pasteur · Tol
      </text>
      <text x="284" y="60" fill="currentColor" fontSize="11" fontWeight="800" fontFamily="var(--font-display)">
        No. 43 · PD Saudara
      </text>
    </svg>
  );
}

/**
 * Section 10: Masked headline + horizontal hairline sweeps + scrubbed map route draw.
 */
export function LocationSection() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [showLiveMap, setShowLiveMap] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-loc-line]", {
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

      gsap.fromTo(
        "[data-loc-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 76%",
            once: true,
          },
        }
      );

      const route = sectionRef.current!.querySelector<SVGGeometryElement>(
        "[data-map-route]"
      );
      if (route) {
        const len = route.getTotalLength();
        gsap.set(route, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(route, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "center 48%",
            scrub: 0.5,
          },
        });
      }

      const pin = sectionRef.current!.querySelector<SVGGElement>("[data-map-pin]");
      if (pin) {
        gsap.fromTo(
          pin,
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            transformOrigin: "center center",
            duration: 0.55,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [showLiveMap]);

  const handleCopyAddress = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(STORE_INFO.address);
      setCopyState("copied");
      window.setTimeout(() => {
        setCopyState((prev) => (prev === "copied" ? "idle" : prev));
      }, 3000);
    } catch {
      setCopyState("error");
    }
  };

  return (
    <section
      id="lokasi"
      ref={sectionRef}
      aria-labelledby="heading-lokasi"
      className="blueprint-grid scroll-mt-[84px] border-b border-[var(--border-hairline)] py-[var(--section-gap)]"
    >
      <div className="site-shell">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:mb-8 md:mb-10 md:flex-row md:items-end md:gap-4">
          <h2
            id="heading-lokasi"
            className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            <span className="line-mask">
              <span data-loc-line="" className="block">
                Datang cek langsung
              </span>
            </span>
            <span className="line-mask">
              <span data-loc-line="" className="block">
                ke Sukajadi.
              </span>
            </span>
          </h2>
          <p className="max-w-[34ch] text-sm leading-relaxed text-[var(--ink-secondary)] md:text-right">
            Bawa catatan ukuran tukang atau daftar BOQ untuk pengecekan stok di
            gudang.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                <MapPinIcon className="h-4 w-4 shrink-0" />
                <span>{STORE_INFO.name} · Bandung</span>
              </p>

              <address className="mt-2.5 not-italic font-[family-name:var(--font-display)] text-base font-bold leading-snug tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl">
                {STORE_INFO.address}
              </address>

              <dl className="mt-5 text-sm sm:mt-6">
                {[
                  { label: "Jam buka", value: STORE_INFO.hoursPlaceholder },
                  { label: "WhatsApp", value: STORE_INFO.whatsappPlaceholder },
                  { label: "Email", value: STORE_INFO.emailPlaceholder },
                  { label: "Layanan di toko", value: "Cek fisik SNI & atur armada" },
                ].map((row) => (
                  <div key={row.label} className="relative py-3 sm:py-3.5">
                    <span
                      data-loc-rule=""
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[1px] bg-[var(--border-hairline)]"
                    />
                    <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                      <dt className="shrink-0 text-xs text-[var(--ink-muted)] sm:text-sm">
                        {row.label}
                      </dt>
                      <dd className="min-w-0 break-words font-semibold text-[var(--ink-primary)] sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  </div>
                ))}
                <span
                  data-loc-rule=""
                  aria-hidden="true"
                  className="block h-[1px] w-full bg-[var(--border-hairline)]"
                />
              </dl>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="group inline-flex min-h-[48px] w-full items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.98] sm:w-auto"
                >
                  <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)] sm:w-auto">
                    <span className="flex flex-1 items-center justify-center gap-2 px-4 sm:flex-none sm:px-5">
                      {copyState === "copied" ? (
                        <>
                          <CheckIcon className="h-4 w-4 shrink-0" />
                          <span>Alamat tersalin</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-4 w-4 shrink-0" />
                          <span>Salin alamat</span>
                        </>
                      )}
                    </span>
                    <span aria-hidden="true" className="diag-hatch-dark w-3 shrink-0" />
                    <span className="inline-flex w-11 shrink-0 items-center justify-center bg-[var(--accent)] px-3 text-[var(--accent-ink)] sm:w-auto">
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </button>

                <a
                  href={STORE_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-stretch border border-[var(--border-control)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] active:scale-[0.98] sm:w-auto"
                >
                  <span className="flex flex-1 items-center justify-center px-4 sm:flex-none">
                    Buka Google Maps
                  </span>
                  <span aria-hidden="true" className="diag-hatch-fine w-4 shrink-0 border-l border-[var(--border-hairline)]" />
                  <span className="inline-flex w-11 shrink-0 items-center justify-center px-3 sm:w-auto">
                    <ArrowRightIcon className="h-4 w-4 shrink-0" />
                  </span>
                </a>
              </div>

              {copyState === "error" && (
                <p role="alert" className="text-xs text-[var(--ink-secondary)]">
                  Browser memblokir salin otomatis. Blok dan salin teks alamat di
                  atas secara manual.
                </p>
              )}
            </div>
          </div>

          <div className="relative flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:col-span-7 lg:min-h-[380px]">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3.5 py-2 text-xs sm:px-4 sm:py-2.5">
              <span className="min-w-0 truncate font-semibold text-[var(--ink-primary)]">
                {showLiveMap
                  ? "Google Maps Interaktif · Sukajadi"
                  : "Sketsa Akses Blok · No. 43"}
              </span>
              <button
                type="button"
                aria-pressed={showLiveMap}
                onClick={() => setShowLiveMap((prev) => !prev)}
                className="inline-flex min-h-[44px] shrink-0 items-center border border-[var(--border-control)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] active:scale-[0.97] sm:px-3.5"
              >
                {showLiveMap ? "Sketsa blok" : "Peta interaktif"}
              </button>
            </div>

            <div className="relative flex-1 bg-[var(--bg-surface)]">
              {showLiveMap ? (
                <iframe
                  title="Peta lokasi PD Saudara Toko Besi dan Baja di Sukajadi, Bandung"
                  src={STORE_INFO.mapsEmbedSrc}
                  width={800}
                  height={420}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[280px] w-full border-0 sm:h-[380px]"
                />
              ) : (
                <div className="flex h-full flex-col">
                  <div className="flex-1">
                    <SukajadiBlueprintMapSvg />
                  </div>
                  <div className="flex items-stretch border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] sm:absolute sm:bottom-0 sm:left-0 sm:border-r">
                    <div className="min-w-0 flex-1 px-4 py-2.5 sm:py-3">
                      <p className="font-[family-name:var(--font-display)] text-sm font-extrabold text-[var(--ink-primary)]">
                        {STORE_INFO.name}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        No. 43, Sukawarna, Kec. Sukajadi
                      </p>
                    </div>
                    <span aria-hidden="true" className="hazard-stripe w-2 shrink-0" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
