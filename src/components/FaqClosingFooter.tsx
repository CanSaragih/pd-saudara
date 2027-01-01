"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORE_INFO, TECHNICAL_FAQS } from "@/data/catalog";
import { TOTAL_PRICELIST_ITEMS } from "@/data/pricelist";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  MinusIcon,
  PlusIcon,
  SteelSketchIcon,
} from "./Icons";
import { MagneticBackToTop } from "./MagneticBackToTop";

type InquiryIntent = "Cek stok harian" | "Tanya WF & H-Beam" | "Jadwal kirim";

const INQUIRY_INTENTS: InquiryIntent[] = [
  "Cek stok harian",
  "Tanya WF & H-Beam",
  "Jadwal kirim",
];

function SteelWarehouseWireframeSvg() {
  return (
    <svg
      viewBox="0 0 1280 260"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full text-[#83a496]"
    >
      <path
        data-footer-draw=""
        d="M36 92 L320 26 L640 92 L960 26 L1244 92"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        data-footer-draw=""
        d="M36 108 H1244 M140 68 V108 M230 46 V108 M320 26 V244 M425 48 V108 M532 70 V108 M640 92 V244 M748 70 V108 M855 48 V108 M960 26 V244 M1050 46 V108 M1140 68 V108"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.72"
      />
      <rect data-footer-draw="" x="68" y="122" width="1144" height="16" stroke="currentColor" strokeWidth="1.2" />
      <path data-footer-draw="" d="M524 138 V170 M508 170 H540 L533 186 H515 Z" stroke="#f06a2b" strokeWidth="1.8" />
      <path data-footer-draw="" d="M72 244 V146 M174 244 V146 M72 174 H212 M72 204 H212 M72 230 H212" stroke="currentColor" strokeWidth="1.2" />
      <rect x="84" y="160" width="114" height="12" stroke="#f06a2b" strokeWidth="1.3" />
      <rect x="84" y="190" width="114" height="12" stroke="#f06a2b" strokeWidth="1.3" />

      <path data-footer-draw="" d="M1106 244 V146 M1208 244 V146 M1068 174 H1208 M1068 204 H1208 M1068 230 H1208" stroke="currentColor" strokeWidth="1.2" />
      <rect x="1082" y="160" width="114" height="12" stroke="#f06a2b" strokeWidth="1.3" />
      <rect x="1082" y="190" width="114" height="12" stroke="#f06a2b" strokeWidth="1.3" />

      <path data-footer-draw="" d="M708 228 H906 V188 H850 V162 H802 L786 188 H708 V228 Z" stroke="currentColor" strokeWidth="1.3" />
      <line data-footer-draw="" x1="704" y1="180" x2="836" y2="180" stroke="#f06a2b" strokeWidth="2.2" />
      <circle cx="748" cy="232" r="13" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="870" cy="232" r="13" stroke="currentColor" strokeWidth="1.4" />

      <line x1="16" y1="244" x2="1264" y2="244" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function SiteFooter({ showBackToTop = true }: { showBackToTop?: boolean }) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      // Scrubbed wireframe drawing as footer enters
      const paths = footerRef.current!.querySelectorAll<SVGGeometryElement>(
        "[data-footer-draw]"
      );
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        stagger: 0.02,
        ease: "none",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
          end: "bottom bottom",
          scrub: 0.45,
        },
      });

      // Giant PD SAUDARA wordmark rising from horizon scrubbed to scroll
      gsap.fromTo(
        "[data-footer-wordmark]",
        { yPercent: 32 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 0.5,
          },
        }
      );

      // Circular stamp text ring rotates smoothly on scroll (non-infinite, scroll-driven)
      gsap.fromTo(
        "[data-footer-stamp]",
        { rotation: 0 },
        {
          rotation: 135,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.5,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#0d1d17] text-[#f4f7f5]"
    >
      <div className="hazard-stripe h-[5px] w-full" aria-hidden="true" />

      <div className="site-shell pb-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom,0px)+2rem)] pt-10 sm:pt-14 md:pb-10 lg:pt-16">
        <div className="flex flex-col items-start justify-between gap-5 border-b border-[#274035] pb-8 sm:pb-12 lg:flex-row lg:items-end lg:gap-6">
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,7vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#f4f7f5]">
            Besinya sudah siap.
            <br />
            Tinggal <span className="marker-underline">bangun.</span>
          </h2>

          <Link
            href="/daftar-harga"
            className="group inline-flex min-h-[48px] w-full shrink-0 items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.98] sm:w-auto"
          >
            <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[#f06a2b] text-[#0d1d17] sm:w-auto">
              <span className="flex flex-1 items-center justify-center px-5 sm:flex-none">
                Buka daftar harga ({TOTAL_PRICELIST_ITEMS})
              </span>
              <span aria-hidden="true" className="diag-hatch-dark w-3.5 shrink-0" />
              <span className="inline-flex w-12 shrink-0 items-center justify-center bg-[#ffffff] px-3.5 text-[#0d1d17] sm:w-auto">
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 py-8 sm:grid-cols-2 sm:gap-10 sm:py-12 lg:grid-cols-12">
          <div className="hidden sm:block lg:col-span-3">
            <MagneticBackToTop
              mode={showBackToTop ? "scroll-top" : "home-link"}
              variant="stamp"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 sm:contents">
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold text-[#a6b5ae]">Produk</p>
              <ul className="mt-2 flex list-none flex-col p-0 text-sm">
                <li>
                  <Link
                    href="/daftar-harga"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    Semua daftar harga ({TOTAL_PRICELIST_ITEMS})
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daftar-harga?kategori=Besi%20Beton"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    Besi Beton SNI
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daftar-harga?kategori=Baja%20Profil"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    WF, H-Beam, UNP &amp; CNP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daftar-harga?kategori=Pipa%2C%20Hollow%20%26%20Plat"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    Pipa, Hollow &amp; Plat
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs font-semibold text-[#a6b5ae]">Informasi</p>
              <ul className="mt-2 flex list-none flex-col p-0 text-sm">
                <li>
                  <Link
                    href="/#alur"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    Empat langkah pesan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#aturan"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    Aturan kirim &amp; SNI
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#lokasi"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    Lokasi toko Sukajadi
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#bantuan"
                    className="inline-flex min-h-[44px] items-center text-[#cfd9d4] transition-colors hover:text-[#f06a2b]"
                  >
                    Tanya jawab &amp; formulir
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-[#a6b5ae]">Kontak toko</p>
            <div className="mt-3 space-y-2 text-sm text-[#cfd9d4]">
              <p className="font-semibold text-[#f4f7f5]">
                {STORE_INFO.whatsappPlaceholder}
              </p>
              <p>{STORE_INFO.emailPlaceholder}</p>
              <p className="leading-relaxed">{STORE_INFO.address}</p>
              <p className="text-xs text-[#a6b5ae]">{STORE_INFO.hoursPlaceholder}</p>
            </div>
          </div>
        </div>

        <div className="relative pt-2">
          <SteelWarehouseWireframeSvg />
          <div className="-mt-8 overflow-hidden sm:-mt-14" aria-hidden="true">
            <svg
              data-footer-wordmark=""
              viewBox="0 0 1180 176"
              className="h-auto w-full text-[#f4f7f5] will-change-transform"
            >
              <text
                x="2"
                y="148"
                fill="currentColor"
                fontFamily="var(--font-display)"
                fontSize="164"
                fontWeight="800"
                letterSpacing="-7"
              >
                PD SAUDARA
              </text>
            </svg>
          </div>
        </div>

        <div className="hazard-stripe mt-6 h-[4px] w-full" aria-hidden="true" />
        <div className="mt-5 flex flex-col items-start justify-between gap-3 text-xs text-[#a6b5ae] sm:flex-row sm:items-center">
          <p className="max-w-[80ch] leading-relaxed">
            © 2026 {STORE_INFO.name} Bandung. Harga di halaman Daftar Harga
            adalah harga acuan contoh; foto gudang baja merupakan ilustrasi
            sementara sebelum foto stok asli toko diunggah.
          </p>
          <MagneticBackToTop
            mode={showBackToTop ? "scroll-top" : "home-link"}
            variant="compact"
          />
        </div>
      </div>
    </footer>
  );
}

export function FaqClosingFooter() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(TECHNICAL_FAQS[0].id);
  const [intent, setIntent] = useState<InquiryIntent>("Cek stok harian");
  const [senderName, setSenderName] = useState("");
  const [contactOrArea, setContactOrArea] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<"idle" | "copied" | "manual">(
    "idle"
  );
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);

  const faqRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !faqRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-faq-line]", {
        yPercent: 108,
        duration: 0.8,
        ease: "power4.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: faqRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.fromTo(
        "[data-faq-form]",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.85,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: faqRef.current,
            start: "top 76%",
            once: true,
          },
        }
      );
    }, faqRef);

    return () => ctx.revert();
  }, []);

  const handleInquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName || !trimmedNotes) {
      setFormError(
        "Isi nama dan rincian ukuran besi atau pertanyaan yang ingin dikirim."
      );
      setSubmitState("idle");
      return;
    }

    setFormError(null);
    const lines = [
      `Halo ${STORE_INFO.name} Bandung (${intent}):`,
      `- Nama: ${trimmedName}`,
      contactOrArea.trim() ? `- Kontak / Area proyek: ${contactOrArea.trim()}` : null,
      `- Catatan: ${trimmedNotes}`,
      "Mohon info ketersediaan stok dan harga terbaru. Terima kasih.",
    ].filter((line): line is string => line !== null);

    const msg = lines.join("\n");
    setGeneratedMessage(msg);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(msg);
      setSubmitState("copied");
    } catch {
      setSubmitState("manual");
    }
  };

  return (
    <>
      <section
        id="bantuan"
        ref={faqRef}
        aria-labelledby="heading-bantuan"
        className="scroll-mt-[84px] bg-[var(--bg-canvas)] py-[var(--section-gap)]"
      >
        <div className="site-shell">
          <div className="mb-7 flex flex-col items-start justify-between gap-3 sm:mb-10 md:flex-row md:items-end md:gap-4">
            <h2
              id="heading-bantuan"
              className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,4.6vw,3.35rem)] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)]"
            >
              <span className="line-mask">
                <span data-faq-line="" className="block">
                  Masih ada yang mengganjal?
                </span>
              </span>
            </h2>
            <p className="max-w-[34ch] text-sm leading-relaxed text-[var(--ink-secondary)] md:text-right">
              Yang sering ditanyakan sudah dijawab. Sisanya tulis di formulir
              tanya stok.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-6">
              {TECHNICAL_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border bg-[var(--bg-surface)] transition-colors ${
                      isOpen
                        ? "border-[var(--border-strong)]"
                        : "border-[var(--border-hairline)]"
                    }`}
                  >
                    {isOpen && (
                      <div className="hazard-stripe h-[4px] w-full" aria-hidden="true" />
                    )}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-3 px-3.5 py-3.5 text-left transition-colors active:bg-[var(--bg-paper)] sm:min-h-[64px] sm:gap-4 sm:px-4 sm:py-4"
                    >
                      <span className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                        <SteelSketchIcon
                          kind={faq.icon}
                          className="hidden h-8 w-8 shrink-0 text-[var(--ink-primary)] sm:block"
                        />
                        <span className="font-[family-name:var(--font-display)] text-[0.96rem] font-bold leading-snug text-[var(--ink-primary)] sm:text-base">
                          {faq.question}
                        </span>
                      </span>
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-colors ${
                          isOpen
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                            : "border-[var(--border-control)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                        }`}
                      >
                        {isOpen ? (
                          <MinusIcon className="h-4 w-4" />
                        ) : (
                          <PlusIcon className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${faq.id}`}
                        className="border-t border-[var(--border-hairline)] px-4 pb-5 pt-3.5 sm:pl-[62px]"
                      >
                        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              data-faq-form=""
              className="border border-[var(--border-strong)] bg-[var(--bg-surface)] lg:col-span-6"
            >
              <div className="bg-[#0d1d17] p-4 text-[#f4f7f5] sm:p-6">
                <p className="text-xs font-semibold text-[#a6b5ae]">Saya mau</p>
                <div
                  role="tablist"
                  aria-label="Pilih keperluan pesan"
                  className="mobile-scroll-strip mt-3 flex flex-nowrap gap-2 overflow-x-auto pb-0.5 sm:flex-wrap"
                >
                  {INQUIRY_INTENTS.map((item) => {
                    const selected = intent === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setIntent(item)}
                        className={`min-h-[44px] shrink-0 whitespace-nowrap border px-3.5 text-xs font-bold transition-colors active:scale-[0.97] sm:text-sm ${
                          selected
                            ? "border-[#ffffff] bg-[#ffffff] text-[#0d1914]"
                            : "border-[#3c564b] bg-transparent text-[#cfd9d4] hover:border-[#f06a2b] hover:text-[#ffffff]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleInquirySubmit} noValidate className="space-y-4 p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="faq-inquiry-name"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      Nama
                    </label>
                    <input
                      id="faq-inquiry-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Nama kamu atau proyek"
                      className="mt-1.5 min-h-[46px] w-full border border-[var(--border-control)] bg-[var(--bg-canvas)] px-3.5 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="faq-inquiry-area"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      Area kirim / WhatsApp (opsional)
                    </label>
                    <input
                      id="faq-inquiry-area"
                      type="text"
                      autoComplete="street-address"
                      value={contactOrArea}
                      onChange={(e) => setContactOrArea(e.target.value)}
                      placeholder="Contoh: Pasteur, Bandung"
                      className="mt-1.5 min-h-[46px] w-full border border-[var(--border-control)] bg-[var(--bg-canvas)] px-3.5 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="faq-inquiry-notes"
                    className="block text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    Rincian ukuran besi atau pertanyaanmu
                  </label>
                  <textarea
                    id="faq-inquiry-notes"
                    rows={4}
                    required
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Contoh: WF 200 x 8 btg, Besi Ulir D13 SNI x 30 btg, jalan lebar 4 meter"
                    className="mt-1.5 w-full border border-[var(--border-control)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="border border-[var(--accent)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="group inline-flex min-h-[50px] w-full items-stretch text-sm font-semibold transition-opacity hover:opacity-92 active:scale-[0.99]"
                >
                  <span className="chamfer-btn flex w-full items-stretch overflow-hidden bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                    <span className="flex flex-1 items-center justify-center gap-2 px-4">
                      {submitState === "copied" ? (
                        <>
                          <CheckIcon className="h-4 w-4 shrink-0" />
                          <span>Pesan tersalin, tempel di WhatsApp</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-4 w-4 shrink-0" />
                          <span>Salin format pesan WhatsApp</span>
                        </>
                      )}
                    </span>
                    <span aria-hidden="true" className="diag-hatch-dark w-4 shrink-0" />
                    <span className="inline-flex w-12 shrink-0 items-center justify-center bg-[var(--accent)] text-[var(--accent-ink)]">
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </button>

                {generatedMessage && (
                  <div
                    role="status"
                    className="border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-3.5"
                  >
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      {submitState === "copied"
                        ? "Teks sudah disalin ke clipboard (siap ditempel ke WhatsApp):"
                        : "Salin teks berikut secara manual untuk dikirim ke WhatsApp:"}
                    </p>
                    <textarea
                      readOnly
                      rows={5}
                      value={generatedMessage}
                      aria-label="Pratinjau pesan WhatsApp"
                      onFocus={(e) => e.currentTarget.select()}
                      className="mt-2 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-sm text-[var(--ink-primary)]"
                    />
                  </div>
                )}

                <p className="text-xs text-[var(--ink-muted)]">
                  WhatsApp toko: {STORE_INFO.whatsappPlaceholder}. Tidak ada
                  keranjang belanja atau pembayaran di website ini.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter showBackToTop />
    </>
  );
}
