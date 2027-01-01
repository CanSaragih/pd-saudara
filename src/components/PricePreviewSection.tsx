"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PRICELIST_TABLES,
  TOTAL_PRICELIST_ITEMS,
  formatRupiah,
} from "@/data/pricelist";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";
import { SteelPanoramaStrip } from "./ScrollRevealPrimitives";

/**
 * Dark Contrast Band (#0D1D17) with modern scrubbed kinetic typography split
 * (line 1 left->center, line 2 right->center), scrubbed depth lift on the center
 * burnt-orange WF card, and dual-layer dark horizontal panorama below.
 */
export function PricePreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const featuredTables = PRICELIST_TABLES.filter((t) => t.featuredOnHome);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Counter-directional kinetic headline split scrubbed to scroll
      gsap.fromTo(
        "[data-price-line-left]",
        { x: -56, opacity: 0.3 },
        {
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 34%",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        "[data-price-line-right]",
        { x: 48, opacity: 0.3 },
        {
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 34%",
            scrub: 0.5,
          },
        }
      );

      // Architectural curtain reveal on outer cards
      gsap.fromTo(
        "[data-price-card='outer']",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );

      // Scrubbed vertical elevation lift on the center burnt-orange WF card
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1280px)", () => {
        gsap.fromTo(
          "[data-price-card='center']",
          { y: 40 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "bottom 35%",
              scrub: 0.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cuplikan-harga"
      ref={sectionRef}
      aria-labelledby="heading-cuplikan-harga"
      className="scroll-mt-[84px] w-full overflow-x-clip"
    >
      <div className="hazard-stripe h-[5px] w-full" aria-hidden="true" />

      <div className="dark-diagonal-bg w-full py-[var(--section-gap)] text-[#f4f7f5]">
        <div className="site-shell">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 md:mb-12 md:flex-row md:items-end md:gap-6">
            <div>
              <h2
                id="heading-cuplikan-harga"
                className="font-[family-name:var(--font-display)] text-[clamp(1.7rem,5vw,3.75rem)] font-extrabold tracking-[-0.045em] text-[#f4f7f5]"
              >
                <span data-price-line-left="" className="block will-change-transform">
                  Cek harga langsung,
                </span>
                <span data-price-line-right="" className="block will-change-transform">
                  baris demi baris.
                </span>
              </h2>
              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#cfd9d4]">
                Tiga kategori utama sebagai acuan cepat. Semua{" "}
                <strong className="font-semibold text-[#ffffff]">
                  {TOTAL_PRICELIST_ITEMS} produk besi dan baja ({PRICELIST_TABLES.length}{" "}
                  tabel)
                </strong>{" "}
                ada di halaman Daftar Harga (harga acuan contoh, bukan harga
                mengikat).
              </p>
            </div>

            <Link
              href="/daftar-harga"
              className="group inline-flex min-h-[48px] w-full shrink-0 items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.98] sm:w-auto"
            >
              <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[#f06a2b] text-[#0d1d17] sm:w-auto">
                <span className="flex flex-1 items-center justify-center px-4 sm:flex-none sm:px-5">
                  Buka semua {TOTAL_PRICELIST_ITEMS} daftar harga
                </span>
                <span aria-hidden="true" className="diag-hatch-dark w-3.5 shrink-0" />
                <span className="inline-flex w-12 shrink-0 items-center justify-center bg-[#ffffff] px-3.5 text-[#0d1d17] sm:w-auto">
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredTables.map((table, idx) => {
              const isCenter = idx === 1;
              const isThird = idx === 2;
              const previewRows = table.items.slice(0, 6);
              const captionId = `preview-table-${table.id}`;

              return (
                <article
                  key={table.id}
                  data-price-card={isCenter ? "center" : "outer"}
                  className={`flex flex-col border will-change-transform ${
                    isThird ? "md:col-span-2 xl:col-span-1" : ""
                  } ${
                    isCenter
                      ? "border-[#f06a2b] bg-[#bd4312] text-[#ffffff]"
                      : "border-[#274035] bg-[#ffffff] text-[#0d1914]"
                  }`}
                >
                  <div
                    className={`flex items-baseline justify-between gap-3 border-b px-4 py-3.5 sm:px-5 sm:py-4 ${
                      isCenter
                        ? "border-white/25 bg-[#a6390e]"
                        : "border-[#d4dbd7] bg-[#f7f8f5]"
                    }`}
                  >
                    <div className="min-w-0">
                      <h3
                        id={captionId}
                        className="font-[family-name:var(--font-display)] text-base font-extrabold tracking-[-0.02em]"
                      >
                        {table.title}
                      </h3>
                      <p
                        className={`mt-0.5 text-xs ${
                          isCenter ? "text-white/90" : "text-[#49554f]"
                        }`}
                      >
                        {table.note}
                      </p>
                    </div>
                    <span
                      className={`tabular-nums shrink-0 text-xs font-semibold ${
                        isCenter ? "text-white" : "text-[#3a4640]"
                      }`}
                    >
                      {table.items.length} item
                    </span>
                  </div>

                  {/* Mobile (< sm): Reflowed label-value rows with zero horizontal overflow */}
                  <ul
                    aria-labelledby={captionId}
                    className={`m-0 flex-1 list-none divide-y p-0 sm:hidden ${
                      isCenter ? "divide-white/18" : "divide-[#e4e9e6]"
                    }`}
                  >
                    {previewRows.map((row) => (
                      <li
                        key={row.id}
                        className="flex items-start justify-between gap-3 px-4 py-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold leading-snug">
                            {row.name}
                          </p>
                          {row.spec && (
                            <p
                              className={`mt-0.5 text-xs ${
                                isCenter ? "text-white/85" : "text-[#525e58]"
                              }`}
                            >
                              {row.spec}
                            </p>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="tabular-nums whitespace-nowrap text-sm font-bold">
                            {formatRupiah(row.price)}
                          </p>
                          <p
                            className={`text-xs ${
                              isCenter ? "text-white/85" : "text-[#49554f]"
                            }`}
                          >
                            / {row.unit}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Tablet & Desktop (sm+): Clean multi-column table */}
                  <div
                    role="region"
                    aria-labelledby={captionId}
                    tabIndex={0}
                    className="hidden flex-1 overflow-x-auto sm:block"
                  >
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr
                          className={`border-b text-xs font-semibold ${
                            isCenter
                              ? "border-white/25 text-white/90"
                              : "border-[#d4dbd7] text-[#525e58]"
                          }`}
                        >
                          <th scope="col" className="px-4 py-2.5 lg:px-5">
                            Produk / Ukuran
                          </th>
                          <th scope="col" className="px-2 py-2.5 text-center">
                            Sat.
                          </th>
                          <th scope="col" className="px-4 py-2.5 text-right lg:px-5">
                            Acuan
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {previewRows.map((row) => (
                          <tr
                            key={row.id}
                            className={`border-b last:border-b-0 ${
                              isCenter
                                ? "border-white/18 hover:bg-black/10"
                                : "border-[#e4e9e6] hover:bg-[#f7f8f5]"
                            }`}
                          >
                            <th scope="row" className="px-4 py-2.5 font-medium lg:px-5">
                              <span>{row.name}</span>
                              {row.spec && (
                                <span
                                  className={`ml-1.5 text-xs font-normal ${
                                    isCenter ? "text-white/85" : "text-[#525e58]"
                                  }`}
                                >
                                  {row.spec}
                                </span>
                              )}
                            </th>
                            <td
                              className={`px-2 py-2.5 text-center text-xs ${
                                isCenter ? "text-white/90" : "text-[#3a4640]"
                              }`}
                            >
                              {row.unit}
                            </td>
                            <td className="tabular-nums whitespace-nowrap px-4 py-2.5 text-right font-bold lg:px-5">
                              {formatRupiah(row.price)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div
                    className={`border-t p-3.5 sm:p-4 ${
                      isCenter ? "border-white/25" : "border-[#d4dbd7]"
                    }`}
                  >
                    <Link
                      href={`/daftar-harga?kategori=${encodeURIComponent(table.group)}#${table.id}`}
                      className={`inline-flex min-h-[44px] w-full items-center justify-between border px-4 text-xs font-bold transition-colors active:scale-[0.99] ${
                        isCenter
                          ? "border-white bg-[#ffffff] text-[#0d1914] hover:bg-[#f7f8f5]"
                          : "border-[#0d1914] bg-transparent text-[#0d1914] hover:bg-[#0d1914] hover:text-[#ffffff]"
                      }`}
                    >
                      <span>Lihat semua {table.items.length} item</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <SteelPanoramaStrip variant="dark" direction="right" />
    </section>
  );
}
