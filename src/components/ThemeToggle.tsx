"use client";

import { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type ResolvedScheme = "light" | "dark";

const STORAGE_KEY = "pd-saudara-theme";
const SCHEME_EVENT = "pd-saudara-theme-change";

function readEffectiveScheme(): ResolvedScheme {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const content = meta?.getAttribute("content");
  return content === "dark" ? "dark" : "light";
}

function applySchemeMeta(scheme: ResolvedScheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) return;
  meta.setAttribute("content", scheme);
}

function subscribeScheme(onStoreChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      applySchemeMeta(e.newValue === "dark" ? "dark" : "light");
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SCHEME_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SCHEME_EVENT, onStoreChange);
  };
}

function getClientSnapshot(): ResolvedScheme {
  return readEffectiveScheme();
}

function getServerSnapshot(): ResolvedScheme {
  return "light";
}

/**
 * Icon-only animated theme toggler:
 * - Larger 24px morphing Sun/Moon SVG icon with 550ms smooth rotation & eclipse morph.
 * - Balanced, fluid 700ms circular View Transition sweep radiating from the button center
 *   using flushSync for frame-accurate state capture (instant under prefers-reduced-motion).
 */
export function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const scheme = useSyncExternalStore(
    subscribeScheme,
    getClientSnapshot,
    getServerSnapshot
  );

  const isDark = scheme === "dark";

  const commitScheme = (target: ResolvedScheme) => {
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    applySchemeMeta(target);
    window.dispatchEvent(new Event(SCHEME_EVENT));
  };

  const handleToggle = () => {
    const current = readEffectiveScheme();
    const target: ResolvedScheme = current === "dark" ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      reduced ||
      typeof document.startViewTransition !== "function" ||
      !buttonRef.current
    ) {
      commitScheme(target);
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        commitScheme(target);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 700,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Ignore cancelled transitions
      });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      title={isDark ? "Mode terang" : "Mode gelap"}
      className="group relative inline-flex h-11 w-11 items-center justify-center border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.94]"
    >
      {/* Larger 24px smooth 550ms morphing Sun <-> Moon icon */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`h-6 w-6 overflow-visible transition-transform duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isDark ? "rotate-[-25deg]" : "rotate-0"
        }`}
      >
        <defs>
          <mask id="theme-moon-mask">
            <rect x="0" y="0" width="24" height="24" fill="white" />
            <circle
              cx={isDark ? "16.5" : "25"}
              cy={isDark ? "7.5" : "1"}
              r="6.2"
              fill="black"
              className="transition-all duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
            />
          </mask>
        </defs>

        <circle
          cx="12"
          cy="12"
          r={isDark ? "7.1" : "4.6"}
          fill="currentColor"
          mask="url(#theme-moon-mask)"
          className="transition-all duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        />

        <g
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="square"
          className={`origin-center transition-all duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isDark
              ? "scale-0 rotate-[120deg] opacity-0"
              : "scale-100 rotate-0 opacity-100"
          }`}
        >
          <line x1="12" y1="2.2" x2="12" y2="4.4" />
          <line x1="12" y1="19.6" x2="12" y2="21.8" />
          <line x1="2.2" y1="12" x2="4.4" y2="12" />
          <line x1="19.6" y1="12" x2="21.8" y2="12" />
          <line x1="5.07" y1="5.07" x2="6.63" y2="6.63" />
          <line x1="17.37" y1="17.37" x2="18.93" y2="18.93" />
          <line x1="18.93" y1="5.07" x2="17.37" y2="6.63" />
          <line x1="6.63" y1="17.37" x2="5.07" y2="18.93" />
        </g>
      </svg>
    </button>
  );
}
