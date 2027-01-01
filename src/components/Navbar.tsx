"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { MobileBottomNav } from "./MobileBottomNav";
import { scrollToSection } from "./SmoothScrollProvider";
import { STORE_INFO } from "@/data/catalog";

interface NavbarProps {
  activePath?: "/" | "/daftar-harga";
}

interface NavItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

export function Navbar({ activePath = "/" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const navItems: NavItem[] =
    activePath === "/"
      ? [
          { label: "Profil", href: "#profil" },
          { label: "Produk", href: "#produk" },
          { label: "Alur", href: "#alur" },
          { label: "Daftar Harga", href: "/daftar-harga", isRoute: true },
          { label: "Lokasi", href: "#lokasi" },
          { label: "Tanya", href: "#bantuan" },
        ]
      : [
          { label: "Beranda", href: "/", isRoute: true },
          { label: "Daftar Harga", href: "/daftar-harga", isRoute: true },
          { label: "Lokasi", href: "/#lokasi", isRoute: true },
          { label: "Tanya", href: "/#bantuan", isRoute: true },
        ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const bar = progressBarRef.current;
    if (!bar) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      bar.style.transform = "scaleX(0)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
      "a[href], button:not(:disabled)"
    );
    firstFocusable?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;

      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not(:disabled)"
        )
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMenuOpen(false);
      scrollToSection(href);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-[var(--nav-height)] w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <nav
          aria-label="Navigasi utama"
          className="flex h-full w-full items-center justify-between gap-2 px-[var(--shell-pad)] sm:gap-3"
        >
          {/* Clean text-only brand wordmark: PD Saudara */}
          <div className="flex min-w-0 items-center">
            <Link
              href={activePath === "/" ? "#gerbang" : "/"}
              onClick={(e) => {
                if (activePath === "/") {
                  e.preventDefault();
                  scrollToSection("#gerbang");
                }
              }}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap font-[family-name:var(--font-display)] text-[1.15rem] font-extrabold tracking-[-0.045em] text-[var(--ink-primary)] transition-colors duration-200 hover:text-[var(--accent)] active:opacity-80 sm:text-[1.28rem]"
            >
              {STORE_INFO.name}
            </Link>
          </div>

          {/* Desktop navigation links with smooth directional underline hover */}
          <ul className="hidden list-none items-center gap-1 p-0 lg:flex">
            {navItems.map((item) => {
              const isCurrent = item.isRoute && item.href === activePath;
              return (
                <li key={item.href}>
                  {item.isRoute ? (
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`nav-link-underline inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium transition-colors duration-200 ${
                        isCurrent
                          ? "font-semibold text-[var(--ink-primary)]"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="nav-link-underline inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-200 hover:text-[var(--ink-primary)]"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            {/* Tablet (md+) & Desktop CTA button; on phones (< md) Harga sits cleanly in MobileBottomNav */}
            {activePath === "/" ? (
              <Link
                href="/daftar-harga"
                className="group hidden min-h-[44px] items-stretch text-sm font-semibold transition-opacity duration-[var(--dur-fast)] hover:opacity-92 active:scale-[0.98] md:inline-flex"
              >
                <span className="chamfer-btn inline-flex items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                  <span className="inline-flex items-center whitespace-nowrap px-4">
                    Daftar Harga
                  </span>
                  <span aria-hidden="true" className="diag-hatch-dark w-3" />
                  <span className="inline-flex items-center justify-center bg-[var(--accent)] px-3 text-[var(--accent-ink)]">
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            ) : (
              <Link
                href="/#lokasi"
                className="group hidden min-h-[44px] items-stretch text-sm font-semibold transition-opacity duration-[var(--dur-fast)] hover:opacity-92 active:scale-[0.98] md:inline-flex"
              >
                <span className="chamfer-btn inline-flex items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                  <span className="inline-flex items-center whitespace-nowrap px-4">
                    Lokasi Toko
                  </span>
                  <span aria-hidden="true" className="diag-hatch-dark w-3" />
                  <span className="inline-flex items-center justify-center bg-[var(--accent)] px-3 text-[var(--accent-ink)]">
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            )}

            <button
              ref={triggerRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--border-control)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] active:scale-[0.97] sm:text-sm lg:hidden"
            >
              {menuOpen ? (
                <CloseIcon className="h-4 w-4 shrink-0" />
              ) : (
                <MenuIcon className="h-4 w-4 shrink-0" />
              )}
              <span>{menuOpen ? "Tutup" : "Menu"}</span>
            </button>
          </div>
        </nav>

        {/* Scroll-scrubbed diagonal hazard progress bar */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="hazard-stripe pointer-events-none absolute inset-x-0 bottom-[-2px] h-[4px] origin-left will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />

        {menuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => {
                setMenuOpen(false);
                triggerRef.current?.focus();
              }}
              className="fixed inset-0 top-[var(--nav-height)] z-40 bg-black/45 lg:hidden"
            />
            <div
              id="mobile-nav-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi PD Saudara"
              className="fixed inset-x-0 top-[var(--nav-height)] z-50 max-h-[calc(100dvh-var(--nav-height))] overflow-y-auto border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 pt-3 shadow-[var(--shadow-floating)] lg:hidden"
              style={{
                paddingBottom:
                  "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
              }}
            >
              <ul className="flex list-none flex-col divide-y divide-[var(--border-hairline)]/60 p-0">
                {navItems.map((item) => (
                  <li key={item.href}>
                    {item.isRoute ? (
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-[50px] items-center justify-between px-2 text-base font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] active:bg-[var(--bg-surface-alt)]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => handleAnchorClick(e, item.href)}
                        className="flex min-h-[50px] items-center justify-between px-2 text-base font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] active:bg-[var(--bg-surface-alt)]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-[var(--border-hairline)] pt-4 md:hidden">
                <Link
                  href={activePath === "/" ? "/daftar-harga" : "/#lokasi"}
                  onClick={() => setMenuOpen(false)}
                  className="group inline-flex min-h-[48px] w-full items-stretch text-sm font-semibold active:scale-[0.99]"
                >
                  <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                    <span className="flex flex-1 items-center justify-between px-4">
                      <span>
                        {activePath === "/"
                          ? "Buka Daftar Harga Lengkap"
                          : "Lihat Lokasi Toko Sukajadi"}
                      </span>
                    </span>
                    <span aria-hidden="true" className="diag-hatch-dark w-3.5" />
                    <span className="inline-flex w-12 items-center justify-center bg-[var(--accent)] text-[var(--accent-ink)]">
                      <ArrowRightIcon className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </>
        )}
      </header>

      <MobileBottomNav activePath={activePath} />
    </>
  );
}
