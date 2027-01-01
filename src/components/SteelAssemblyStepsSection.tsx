"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ORDER_STEPS, type OrderStepItem } from "@/data/catalog";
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

  return (
    <section
      id="alur"
      ref={trackRef}
      aria-labelledby="heading-alur-pesan"
      className={`scroll-mt-[64px] border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] ${
        reducedMotion ? "" : "lg:h-[300svh]"
      }`}
    >
      <div
        className={
          reducedMotion
            ? "grid grid-cols-1 lg:grid-cols-12"
            : "grid grid-cols-1 lg:sticky lg:top-[var(--nav-height)] lg:h-[calc(100svh-var(--nav-height))] lg:min-h-[580px] lg:grid-cols-12"
        }
      >
        {/* LEFT CONTENT: Full-bleed blueprint stage with scroll-driven 3D Steel Assembly */}
        <div className="blueprint-grid relative flex flex-col justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] lg:col-span-6 lg:h-full lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-3 px-[var(--shell-pad)] pt-5 text-xs">
            <div className="flex items-center gap-2">
              <span className="tabular-nums bg-[#0d1d17] px-2.5 py-1 text-[0.68rem] font-bold text-[#f4f7f5]">
                {PART_CODES[activeStep.focusPart]}
              </span>
              <span className="font-semibold text-[var(--ink-primary)]">
                {PART_LABELS[activeStep.focusPart]}
              </span>
            </div>
          </div>

          <div className="relative h-[340px] flex-1 sm:h-[420px] lg:h-auto">
            <SteelAssembly3D
              focusPart={activeStep.focusPart}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-[var(--shell-pad)] py-3 text-xs text-[var(--ink-muted)]">
            <span>Geser halaman untuk memutar &amp; membedah profil baja 3D.</span>
            <span className="tabular-nums font-bold text-[var(--accent)]">
              0{activeStep.number} / 04
            </span>
          </div>
        </div>

        {/* RIGHT CONTENT: Sticky 4 Steps + Clean Horizontal Progress Bar */}
        <div className="flex flex-col justify-center bg-[var(--bg-canvas)] px-[var(--shell-pad)] py-10 lg:col-span-6 lg:h-full lg:px-12 lg:py-8 xl:px-16">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="heading-alur-pesan"
              className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.3vw,2.95rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[var(--ink-primary)]"
            >
              Empat langkah sampai
              <br />
              besi turun di proyek.
            </h2>

            <div className="hidden shrink-0 flex-col items-end lg:flex">
              <span className="tabular-nums font-[family-name:var(--font-display)] text-sm font-extrabold text-[var(--accent)]">
                Langkah 0{activeStep.number} / 04
              </span>
              <span
                ref={pctLabelRef}
                className="tabular-nums text-xs text-[var(--ink-muted)]"
              >
                0%
              </span>
            </div>
          </div>

          {/* Horizontal Scroll Progress Track */}
          <div
            aria-hidden="true"
            className="mt-5 hidden h-[4px] w-full bg-[var(--border-hairline)] lg:block"
          >
            <div
              ref={topBarRef}
              className="h-full w-full origin-left bg-[var(--accent)] will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {/* 4 Interactive Steps with Per-Step Top Progress Fill */}
          <ol className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] p-0">
            {ORDER_STEPS.map((step, index) => {
              const isSelected = index === activeIndex;
              const isPast = index < activeIndex;

              return (
                <li key={step.number} className="list-none">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleStepClick(index)}
                    className={`relative flex w-full items-start gap-4 py-4 text-left transition-all duration-300 lg:gap-5 ${
                      isSelected
                        ? "bg-[var(--bg-paper)] px-3.5 opacity-100"
                        : isPast
                          ? "px-1.5 opacity-85 hover:bg-[var(--bg-paper)]/60"
                          : "px-1.5 opacity-60 hover:bg-[var(--bg-paper)]/60 hover:opacity-90"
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
                            : undefined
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
                      <span className="block font-[family-name:var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[1.08rem]">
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
