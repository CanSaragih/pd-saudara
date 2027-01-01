import type { Metadata } from "next";
import { Suspense } from "react";
import { PricelistPageClient } from "@/components/PricelistPageClient";

export const metadata: Metadata = {
  title: "Daftar Harga Besi & Baja | PD Saudara Bandung",
  description:
    "Daftar harga acuan 112 produk besi dan baja di PD Saudara Bandung: besi beton polos dan ulir SNI, WF, H-Beam, UNP, CNP, besi siku, hollow, pipa besi, plat hitam, plat bordes, wiremesh, bondek, dan baja ringan.",
};

function PricelistLoadingFallback() {
  return (
    <div className="site-shell py-16">
      <p className="text-sm text-[var(--ink-secondary)]">
        Memuat tabel daftar harga besi dan baja PD Saudara...
      </p>
    </div>
  );
}

export default function DaftarHargaPage() {
  return (
    <Suspense fallback={<PricelistLoadingFallback />}>
      <PricelistPageClient />
    </Suspense>
  );
}
