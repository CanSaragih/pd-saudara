"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { STORE_INFO } from "@/data/catalog";
import {
  PRICELIST_TABLES,
  STEEL_PRICE_GROUPS,
  TOTAL_PRICELIST_ITEMS,
  UNIT_LEGEND,
  formatRupiah,
  type PriceRow,
  type SteelPriceGroup,
} from "@/data/pricelist";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  CopyIcon,
  MapPinIcon,
  SearchIcon,
} from "./Icons";
import { Navbar } from "./Navbar";
import { SiteFooter } from "./FaqClosingFooter";

interface InquiryTarget {
  tableTitle: string;
  row: PriceRow;
}

function isSteelPriceGroup(value: string | null): value is SteelPriceGroup {
  return (
    value === "Besi Beton" ||
    value === "Baja Profil" ||
    value === "Pipa, Hollow & Plat" ||
    value === "Wiremesh & Baja Ringan"
  );
}

export function PricelistPageClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("kategori");
  const initialGroup: SteelPriceGroup | "Semua" = isSteelPriceGroup(initialParam)
    ? initialParam
    : "Semua";

  const [activeGroup, setActiveGroup] = useState<SteelPriceGroup | "Semua">(
    initialGroup
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [legendOpen, setLegendOpen] = useState(false);

  // Non-ecommerce single-item stock inquiry modal
  const [inquiry, setInquiry] = useState<InquiryTarget | null>(null);
  const [inquiryNote, setInquiryNote] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [fallbackText, setFallbackText] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (inquiry) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
      lastTriggerRef.current?.focus();
    }
  }, [inquiry]);

  const filteredTables = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRICELIST_TABLES.filter(
      (table) => activeGroup === "Semua" || table.group === activeGroup
    )
      .map((table) => {
        if (!q) return table;
        const tableMatches =
          table.title.toLowerCase().includes(q) ||
          table.group.toLowerCase().includes(q);
        const items = tableMatches
          ? table.items
          : table.items.filter(
              (row) =>
                row.name.toLowerCase().includes(q) ||
                (row.spec ?? "").toLowerCase().includes(q) ||
                row.unit.toLowerCase().includes(q)
            );
        return { ...table, items };
      })
      .filter((table) => table.items.length > 0);
  }, [activeGroup, searchQuery]);

  const visibleCount = useMemo(
    () => filteredTables.reduce((sum, table) => sum + table.items.length, 0),
    [filteredTables]
  );

  const openInquiry = (
    tableTitle: string,
    row: PriceRow,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setInquiry({ tableTitle, row });
    setInquiryNote("");
    setCopyState("idle");
    setFallbackText(null);
  };

  const closeInquiry = () => {
    setInquiry(null);
  };

  const buildInquiryMessage = (target: InquiryTarget) => {
    const lines = [
      `Halo ${STORE_INFO.name} Bandung, saya ingin menanyakan stok dan harga harian:`,
      `- Kategori: ${target.tableTitle}`,
      `- Produk: ${target.row.name}${target.row.spec ? ` (${target.row.spec})` : ""}`,
      `- Satuan: ${target.row.unit} (harga acuan web: ${formatRupiah(target.row.price)})`,
      inquiryNote.trim() ? `- Catatan: ${inquiryNote.trim()}` : null,
      "Mohon informasi ketersediaan dan harga terbaru. Terima kasih.",
    ].filter((line): line is string => line !== null);
    return lines.join("\n");
  };

  const handleCopyInquiry = async () => {
    if (!inquiry) return;
    const msg = buildInquiryMessage(inquiry);
    setFallbackText(null);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(msg);
      setCopyState("copied");
    } catch {
      setCopyState("error");
      setFallbackText(msg);
    }
  };

  return (
    <>
      <Navbar activePath="/daftar-harga" />

      <main id="konten-utama" className="w-full pb-20">
        {/* Full-width Light-Mode Blueprint Header */}
        <section
          aria-labelledby="heading-daftar-harga"
          className="blueprint-grid border-b border-[var(--border-hairline)]"
        >
          <div className="site-shell pb-9 pt-10 sm:pt-14">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-2 text-xs text-[var(--ink-muted)]"
            >
              <Link href="/" className="hover:text-[var(--ink-primary)]">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[var(--ink-primary)]">
                Daftar Harga Besi &amp; Baja
              </span>
            </nav>

            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h1
                  id="heading-daftar-harga"
                  className="font-[family-name:var(--font-display)] text-[clamp(2.35rem,5vw,4.6rem)] font-bold tracking-[-0.045em] text-[var(--ink-primary)]"
                >
                  Daftar harga besi &amp; baja.
                </h1>
                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  Daftar acuan lengkap untuk{" "}
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    {TOTAL_PRICELIST_ITEMS} produk besi dan baja
                  </strong>{" "}
                  dalam {PRICELIST_TABLES.length} tabel kategori (besi beton SNI,
                  WF, H-Beam, UNP, CNP, siku, hollow, pipa, plat, wiremesh,
                  bondek, dan baja ringan). Angka di bawah adalah{" "}
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    harga acuan contoh
                  </strong>{" "}
                  dan dapat berubah mengikuti update pabrik harian.
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 text-xs lg:max-w-[390px]">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>
                    {STORE_INFO.name} · {STORE_INFO.tagline}
                  </span>
                </div>
                <p className="leading-relaxed text-[var(--ink-secondary)]">
                  {STORE_INFO.address}
                </p>
                <a
                  href={STORE_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Buka Google Maps</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width filter, search, and unit legend controls */}
        <section
          aria-label="Filter dan pencarian daftar harga baja"
          className="site-shell border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-5"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div
              role="tablist"
              aria-label="Filter grup kategori besi dan baja"
              className="flex flex-wrap gap-2"
            >
              {STEEL_PRICE_GROUPS.map((group) => {
                const selected = activeGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveGroup(group)}
                    className="inline-flex min-h-[44px] items-center rounded-[var(--radius-control)] border px-4 text-sm font-medium transition-colors duration-[var(--dur-fast)]"
                    style={{
                      backgroundColor: selected ? "var(--pill-bg)" : "var(--bg-canvas)",
                      color: selected ? "var(--pill-ink)" : "var(--ink-primary)",
                      borderColor: selected ? "var(--pill-bg)" : "var(--border-control)",
                    }}
                  >
                    {group}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex flex-1 flex-col gap-1 sm:min-w-[310px]">
                <label
                  htmlFor="pricelist-search"
                  className="text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Cari profil atau ukuran (contoh: WF 200, Ulir D16, Hollow 40x60, Wiremesh)
                </label>
                <div className="relative flex items-center">
                  <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--ink-muted)]" />
                  <input
                    id="pricelist-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ketik profil atau ukuran baja..."
                    autoComplete="off"
                    className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--border-control)] bg-[var(--bg-canvas)] py-2 pl-10 pr-11 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Hapus pencarian produk"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-1 inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-alt)]"
                    >
                      <CloseIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <button
                type="button"
                aria-expanded={legendOpen}
                aria-controls="unit-legend-panel"
                onClick={() => setLegendOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-between gap-2 rounded-[var(--radius-control)] border border-[var(--border-control)] bg-[var(--bg-canvas)] px-4 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-surface-alt)]"
              >
                <span>Keterangan satuan &amp; panjang</span>
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    legendOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          {legendOpen && (
            <div
              id="unit-legend-panel"
              className="mt-4 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
            >
              <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2 lg:grid-cols-3">
                {UNIT_LEGEND.map((item) => (
                  <div key={item.code} className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-[var(--accent)]">
                      {item.code}:
                    </dt>
                    <dd className="text-[var(--ink-secondary)]">{item.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <p className="tabular-nums mt-4 text-xs text-[var(--ink-muted)]">
            Menampilkan {visibleCount} produk baja dalam {filteredTables.length}{" "}
            tabel kategori
          </p>
        </section>

        {/* Full-width multi-column pricelist tables grid */}
        <section
          aria-label="Tabel daftar harga besi dan baja"
          className="site-shell pt-8"
        >
          {filteredTables.length === 0 ? (
            <div
              role="status"
              className="rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-12 text-center"
            >
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink-primary)]">
                Produk baja tidak ditemukan
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                Tidak ada item yang cocok dengan &ldquo;{searchQuery}&rdquo; pada
                grup kategori {activeGroup}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveGroup("Semua");
                }}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-[var(--radius-control)] bg-[var(--pill-bg)] px-5 text-sm font-semibold text-[var(--pill-ink)]"
              >
                Tampilkan semua produk
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredTables.map((table) => {
                const headingId = `table-heading-${table.id}`;
                return (
                  <article
                    key={table.id}
                    id={table.id}
                    className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  >
                    <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] px-4 py-3.5">
                      <div className="min-w-0">
                        <h2
                          id={headingId}
                          className="font-[family-name:var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--ink-primary)]"
                        >
                          {table.title}
                        </h2>
                        <p className="mt-0.5 text-xs text-[var(--ink-muted-surface)]">
                          {table.note}
                        </p>
                      </div>
                      <span className="tabular-nums shrink-0 text-xs font-medium text-[var(--ink-secondary)]">
                        {table.items.length} item
                      </span>
                    </div>

                    <div
                      role="region"
                      aria-labelledby={headingId}
                      tabIndex={0}
                      className="overflow-x-auto"
                    >
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border-hairline)] text-xs font-semibold text-[var(--ink-muted-surface)]">
                            <th scope="col" className="px-3.5 py-2.5">
                              Produk / Ukuran
                            </th>
                            <th scope="col" className="px-2 py-2.5 text-center">
                              Sat.
                            </th>
                            <th scope="col" className="px-2.5 py-2.5 text-right">
                              Harga Acuan
                            </th>
                            <th scope="col" className="px-3 py-2.5 text-right">
                              Stok
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-hairline)]/70">
                          {table.items.map((row) => (
                            <tr
                              key={row.id}
                              className="transition-colors hover:bg-[var(--bg-canvas)]"
                            >
                              <th
                                scope="row"
                                className="px-3.5 py-2.5 font-medium text-[var(--ink-primary)]"
                              >
                                <span className="block leading-snug">{row.name}</span>
                                {row.spec && (
                                  <span className="block text-xs font-normal text-[var(--ink-muted-surface)]">
                                    {row.spec}
                                  </span>
                                )}
                              </th>
                              <td className="px-2 py-2.5 text-center text-xs text-[var(--ink-secondary)]">
                                {row.unit}
                              </td>
                              <td className="tabular-nums whitespace-nowrap px-2.5 py-2.5 text-right font-semibold text-[var(--ink-primary)]">
                                {formatRupiah(row.price)}
                              </td>
                              <td className="px-3 py-1.5 text-right">
                                <button
                                  type="button"
                                  onClick={(e) =>
                                    openInquiry(table.title, row, e.currentTarget)
                                  }
                                  className="inline-flex min-h-[44px] min-w-[56px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-control)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                                >
                                  Tanya
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Native accessible dialog for non-ecommerce stock inquiry */}
      <dialog
        ref={dialogRef}
        aria-labelledby="inquiry-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          closeInquiry();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeInquiry();
          }
        }}
        className="m-auto w-[min(92vw,520px)] rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0 text-[var(--ink-primary)] shadow-[var(--shadow-floating)] backdrop:bg-black/65"
      >
        {inquiry && (
          <div className="p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Tanya Stok &amp; Harga Harian
                </p>
                <h2
                  id="inquiry-dialog-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]"
                >
                  {inquiry.row.name}
                </h2>
                <p className="tabular-nums mt-1 text-xs text-[var(--ink-secondary)]">
                  {inquiry.tableTitle}
                  {inquiry.row.spec ? ` · ${inquiry.row.spec}` : ""} · Acuan{" "}
                  {formatRupiah(inquiry.row.price)} / {inquiry.row.unit}
                </p>
              </div>

              <button
                type="button"
                aria-label="Tutup dialog tanya stok"
                onClick={closeInquiry}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-surface-alt)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <label
                htmlFor="inquiry-note-input"
                className="block text-xs font-medium text-[var(--ink-secondary)]"
              >
                Catatan perkiraan jumlah batang atau lokasi kirim (opsional)
              </label>
              <input
                id="inquiry-note-input"
                type="text"
                value={inquiryNote}
                onChange={(e) => setInquiryNote(e.target.value)}
                placeholder="Contoh: Butuh 20 batang, kirim ke Sukajadi Bandung"
                className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--border-control)] bg-[var(--bg-surface)] px-3.5 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted-surface)]"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleCopyInquiry}
                className="group inline-flex min-h-[48px] w-full items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.98]"
              >
                <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--accent)] text-[var(--accent-ink)]">
                  <span className="flex flex-1 items-center justify-center gap-2 px-4">
                    {copyState === "copied" ? (
                      <>
                        <CheckIcon className="h-4 w-4 shrink-0" />
                        <span>Pesan tersalin, tempel di WhatsApp</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4 shrink-0" />
                        <span>Salin pesan tanya stok untuk WhatsApp</span>
                      </>
                    )}
                  </span>
                  <span className="inline-flex items-center justify-center bg-black/15 px-3.5">
                    <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                  </span>
                </span>
              </button>

              {copyState === "error" && fallbackText && (
                <div
                  role="alert"
                  className="rounded-[var(--radius-control)] border border-[var(--accent)] bg-[var(--bg-surface)] p-3"
                >
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">
                    Salin otomatis diblokir browser. Salin teks berikut secara
                    manual:
                  </p>
                  <textarea
                    readOnly
                    rows={5}
                    value={fallbackText}
                    aria-label="Teks pesan tanya stok"
                    onFocus={(e) => e.currentTarget.select()}
                    className="mt-2 w-full rounded-[4px] border border-[var(--border-control)] bg-[var(--bg-canvas)] p-2.5 text-sm text-[var(--ink-primary)]"
                  />
                </div>
              )}

              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                Kontak WhatsApp: {STORE_INFO.whatsappPlaceholder}. Lokasi toko:{" "}
                {STORE_INFO.address}.
              </p>
            </div>
          </div>
        )}
      </dialog>

      <SiteFooter showBackToTop={false} />
    </>
  );
}
