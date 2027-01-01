"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  HomeBeamIcon,
  MapPinIcon,
  PriceListIcon,
  SteelStackIcon,
} from "./Icons";
import { scrollToSection } from "./SmoothScrollProvider";

interface MobileBottomNavProps {
  activePath: "/" | "/daftar-harga";
}

type ActiveHomeSection = "gerbang" | "produk" | "lokasi";

/**
 * Architectural thumb-zone mobile bottom navigation (md:hidden):
 * Keeps the 4 primary destinations one thumb tap away with >= 54px touch area,
 * safe-area bottom inset, visible active accent bar, and tactile press states.
 */
export function MobileBottomNav({ activePath }: MobileBottomNavProps) {
  const [activeSection, setActiveSection] =
    useState<ActiveHomeSection>("gerbang");

  useEffect(() => {
    if (activePath !== "/") return;

    const sectionMap: Array<{ id: string; group: ActiveHomeSection }> = [
      { id: "gerbang", group: "gerbang" },
      { id: "standar", group: "gerbang" },
      { id: "manifesto", group: "gerbang" },
      { id: "profil", group: "produk" },
      { id: "produk", group: "produk" },
      { id: "alur", group: "produk" },
      { id: "cuplikan-harga", group: "produk" },
      { id: "gudang", group: "produk" },
      { id: "aturan", group: "lokasi" },
      { id: "lokasi", group: "lokasi" },
      { id: "bantuan", group: "lokasi" },
    ];

    const observed = sectionMap
      .map((entry) => ({
        el: document.getElementById(entry.id),
        group: entry.group,
      }))
      .filter((item): item is { el: HTMLElement; group: ActiveHomeSection } =>
        Boolean(item.el)
      );

    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const matched = observed.find((o) => o.el === visible.target);
        if (matched) setActiveSection(matched.group);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35] }
    );

    observed.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [activePath]);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    selector: string
  ) => {
    e.preventDefault();
    scrollToSection(selector);
  };

  const isHome = activePath === "/";
  const isPricelist = activePath === "/daftar-harga";

  const baseItemClass =
    "relative flex min-h-[54px] flex-1 flex-col items-center justify-center gap-1 px-1 py-1.5 text-[0.7rem] font-semibold leading-none transition-colors duration-150 active:bg-[var(--bg-surface-alt)]";

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/96 backdrop-blur-sm md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="grid grid-cols-4 divide-x divide-[var(--border-hairline)]/60">
        {isHome ? (
          <a
            href="#gerbang"
            onClick={(e) => handleAnchor(e, "#gerbang")}
            aria-current={activeSection === "gerbang" ? "location" : undefined}
            className={`${baseItemClass} ${
              activeSection === "gerbang"
                ? "text-[var(--accent)]"
                : "text-[var(--ink-secondary)]"
            }`}
          >
            {activeSection === "gerbang" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]"
              />
            )}
            <HomeBeamIcon className="h-[19px] w-[19px] shrink-0" />
            <span>Beranda</span>
          </a>
        ) : (
          <Link
            href="/"
            className={`${baseItemClass} text-[var(--ink-secondary)]`}
          >
            <HomeBeamIcon className="h-[19px] w-[19px] shrink-0" />
            <span>Beranda</span>
          </Link>
        )}

        {isHome ? (
          <a
            href="#produk"
            onClick={(e) => handleAnchor(e, "#produk")}
            aria-current={activeSection === "produk" ? "location" : undefined}
            className={`${baseItemClass} ${
              activeSection === "produk"
                ? "text-[var(--accent)]"
                : "text-[var(--ink-secondary)]"
            }`}
          >
            {activeSection === "produk" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]"
              />
            )}
            <SteelStackIcon className="h-[19px] w-[19px] shrink-0" />
            <span>Produk</span>
          </a>
        ) : (
          <Link
            href="/#produk"
            className={`${baseItemClass} text-[var(--ink-secondary)]`}
          >
            <SteelStackIcon className="h-[19px] w-[19px] shrink-0" />
            <span>Produk</span>
          </Link>
        )}

        <Link
          href="/daftar-harga"
          aria-current={isPricelist ? "page" : undefined}
          className={`${baseItemClass} ${
            isPricelist
              ? "bg-[var(--bg-paper)] text-[var(--accent)]"
              : "text-[var(--ink-primary)]"
          }`}
        >
          {isPricelist && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]"
            />
          )}
          <PriceListIcon className="h-[19px] w-[19px] shrink-0" />
          <span>Harga</span>
        </Link>

        {isHome ? (
          <a
            href="#lokasi"
            onClick={(e) => handleAnchor(e, "#lokasi")}
            aria-current={activeSection === "lokasi" ? "location" : undefined}
            className={`${baseItemClass} ${
              activeSection === "lokasi"
                ? "text-[var(--accent)]"
                : "text-[var(--ink-secondary)]"
            }`}
          >
            {activeSection === "lokasi" && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]"
              />
            )}
            <MapPinIcon className="h-[19px] w-[19px] shrink-0" />
            <span>Lokasi</span>
          </a>
        ) : (
          <Link
            href="/#lokasi"
            className={`${baseItemClass} text-[var(--ink-secondary)]`}
          >
            <MapPinIcon className="h-[19px] w-[19px] shrink-0" />
            <span>Lokasi</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
