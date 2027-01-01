"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ORDER_STEPS, type OrderStepItem } from "@/data/catalog";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import { SteelAssembly3D } from "./SteelAssembly3D";

const PART_LABELS: Record<OrderStepItem["focusPart"], string> = {
  wf: "Profil WF & Plat Sambung",
  rebar: "Besi Beton Ulir SNI 12 m",
  pipe: "Pipa Galvanis, Hollow & UNP",
  wiremesh: "Wiremesh & Pelat Lantai",
};

const PART_CODES: Record<OrderStepItem["focusPart"], string> = {
  wf: "WF-200 · 12M",
  rebar: "ULIR-D16 · SNI",
  pipe: "GALV · 6M",
  wiremesh: "MESH-M8 · SNI",
};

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

/**
 * Sticky Scroll-Choreographed 4-Step Section (Video 2 f08-f10):
 * - Desktop (lg+): Tall 300svh sticky track.
 * - Left column: Scroll-driven Three.js 3D steel assembly reacting continuously
 *   to scroll progress (no autonomous idle loop, clean chrome without pause button).
 * - Right column: Clean horizontal scroll progress bar + per-step progress fill lines
 *   (no redundant left vertical rail).
 */
export function SteelAssemblyStepsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const topBarRef = useRef<HTMLDivElement>(null);
  const stepBarRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const pctLabelRef = useRef<HTMLSpanElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const activeStep = ORDER_STEPS[activeIndex] ?? ORDER_STEPS[0];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const track = trackRef.current;
    if (reducedMotion || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = Math.min(Math.max(self.progress, 0), 1);
          scrollProgressRef.current = p;

          if (topBarRef.current) {
            topBarRef.current.style.transform = `scaleX(${p})`;
          }
          if (pctLabelRef.current) {
            pctLabelRef.current.textContent = `${Math.round(p * 100)}%`;
          }

          const stepCount = ORDER_STEPS.length;
          const idx = Math.min(stepCount - 1, Math.floor(p * stepCount));
          setActiveIndex((prev) => (prev === idx ? prev : idx));

          for (let i = 0; i < stepCount; i++) {
            const bar = stepBarRefs.current[i];
            if (!bar) continue;
            const segStart = i / stepCount;
            const segLen = 1 / stepCount;
            const localP = Math.min(Math.max((p - segStart) / segLen, 0), 1);
            bar.style.transform = `scaleX(${localP})`;
          }
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const handleStepClick = (index: number) => {
    setActiveIndex(index);

    const track = trackRef.current;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (track && isDesktop && !reducedMotion) {
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const targetProgress = (index + 0.35) / ORDER_STEPS.length;
      const targetY = trackTop + scrollable * targetProgress;

      const lenis = window.__lenisInstance;
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.9 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    } else {
      const p = (index + 0.5) / ORDER_STEPS.length;
      scrollProgressRef.current = p;
    }
  };

  const stepProgress = (activeIndex + 1) / ORDER_STEPS.length;

  return (
    <section
      id="alur"
      ref={trackRef}
      aria-labelledby="heading-alur-pesan"
      className={`scroll-mt-[var(--nav-height)] border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] ${
        reducedMotion ? "" : "lg:h-[300dvh]"
      }`}
    >
      <div
        className={
          reducedMotion
            ? "grid grid-cols-1 lg:grid-cols-12"
            : "grid grid-cols-1 lg:sticky lg:top-[var(--nav-height)] lg:h-[calc(100dvh-var(--nav-height))] lg:min-h-[580px] lg:grid-cols-12"
        }
      >
        {/* LEFT CONTENT: Full-bleed blueprint stage with scroll-driven (lg+) / touch-controlled (< lg) 3D Steel Assembly */}
        <div className="blueprint-grid relative flex flex-col justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] lg:col-span-6 lg:h-full lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-2 px-[var(--shell-pad)] pt-4 text-xs sm:pt-5">
            <div className="flex min-w-0 items-center gap-2">
              <span className="tabular-nums shrink-0 bg-[#0d1d17] px-2.5 py-1 text-[0.68rem] font-bold text-[#f4f7f5]">
                {PART_CODES[activeStep.focusPart]}
              </span>
              <span className="truncate font-semibold text-[var(--ink-primary)]">
                {PART_LABELS[activeStep.focusPart]}
              </span>
            </div>

            {/* Mobile & Tablet touch step controls (>= 44px) for direct 3D profile inspection */}
            <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
              <button
                type="button"
                aria-label="Profil baja sebelumnya"
                onClick={() =>
                  handleStepClick(
                    (activeIndex - 1 + ORDER_STEPS.length) % ORDER_STEPS.length
                  )
                }
                className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] active:scale-95"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Profil baja berikutnya"
                onClick={() =>
                  handleStepClick((activeIndex + 1) % ORDER_STEPS.length)
                }
                className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] active:scale-95"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative h-[235px] flex-1 sm:h-[290px] lg:h-auto">
            <SteelAssembly3D
              focusPart={activeStep.focusPart}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-[var(--shell-pad)] py-2.5 text-xs text-[var(--ink-muted)] sm:py-3">
            <span className="min-w-0 lg:hidden">
              Ketuk langkah atau panah untuk memutar profil baja 3D.
            </span>
            <span className="hidden min-w-0 lg:inline">
              Geser halaman untuk memutar &amp; membedah profil baja 3D.
            </span>
            <span className="tabular-nums shrink-0 font-bold text-[var(--accent)]">
              0{activeStep.number} / 04
            </span>
          </div>
        </div>

        {/* RIGHT CONTENT: Sticky 4 Steps + Clean Horizontal Progress Bar */}
        <div className="flex flex-col justify-center bg-[var(--bg-canvas)] px-[var(--shell-pad)] py-7 sm:py-9 lg:col-span-6 lg:h-full lg:px-12 lg:py-8 xl:px-16">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="heading-alur-pesan"
              className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,3.4vw,2.95rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[var(--ink-primary)]"
            >
              Empat langkah sampai
              <br />
              besi turun di proyek.
            </h2>

            <div className="flex shrink-0 flex-col items-end">
              <span className="tabular-nums font-[family-name:var(--font-display)] text-xs font-extrabold text-[var(--accent)] sm:text-sm">
                Langkah 0{activeStep.number} / 04
              </span>
              <span
                ref={pctLabelRef}
                className="tabular-nums hidden text-xs text-[var(--ink-muted)] lg:inline"
              >
                0%
              </span>
            </div>
          </div>

          {/* Horizontal Progress Track: stepped on phone/tablet, continuously scrubbed on desktop */}
          <div
            aria-hidden="true"
            className="mt-4 h-[4px] w-full bg-[var(--border-hairline)] lg:mt-5"
          >
            <div
              className="h-full w-full origin-left bg-[var(--accent)] transition-transform duration-300 ease-out lg:hidden"
              style={{ transform: `scaleX(${stepProgress})` }}
            />
            <div
              ref={topBarRef}
              className="hidden h-full w-full origin-left bg-[var(--accent)] will-change-transform lg:block"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {/* 4 Interactive Steps: 1-col stack (phone), 2x2 grid (tablet md), vertical sticky rail (desktop lg+) */}
          <ol className="mt-5 grid grid-cols-1 gap-2.5 p-0 md:grid-cols-2 md:gap-3 lg:mt-6 lg:block lg:divide-y lg:divide-[var(--border-hairline)] lg:border-y lg:border-[var(--border-hairline)]">
            {ORDER_STEPS.map((step, index) => {
              const isSelected = index === activeIndex;
              const isPast = index < activeIndex;

              return (
                <li key={step.number} className="list-none">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleStepClick(index)}
                    className={`relative flex h-full w-full items-start gap-3.5 border text-left transition-all duration-300 active:scale-[0.99] lg:gap-5 lg:border-0 lg:py-4 ${
                      isSelected
                        ? "border-[var(--border-strong)] bg-[var(--bg-paper)] p-3.5 opacity-100 lg:px-3.5"
                        : isPast
                          ? "border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 opacity-90 hover:bg-[var(--bg-paper)]/60 lg:bg-transparent lg:px-1.5"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 opacity-75 hover:bg-[var(--bg-paper)]/60 hover:opacity-100 lg:bg-transparent lg:px-1.5 lg:opacity-60"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
                    >
                      <span
                        ref={(el) => {
                          stepBarRefs.current[index] = el;
                        }}
                        className="block h-full w-full origin-left bg-[var(--accent)] will-change-transform"
                        style={
                          reducedMotion
                            ? { transform: isSelected || isPast ? "scaleX(1)" : "scaleX(0)" }
                            : {
                                transform:
                                  isSelected || isPast ? "scaleX(1)" : "scaleX(0)",
                              }
                        }
                      />
                    </span>

                    <span
                      className={`tabular-nums inline-flex h-9 w-9 shrink-0 items-center justify-center font-[family-name:var(--font-display)] text-sm font-extrabold transition-colors ${
                        isSelected
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : isPast
                            ? "bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                            : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                      }`}
                    >
                      {step.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <span className="block font-[family-name:var(--font-display)] text-[0.98rem] font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[1.06rem]">
                        {step.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                        {step.description}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
