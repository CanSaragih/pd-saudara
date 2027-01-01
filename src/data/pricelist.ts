export type SteelPriceGroup =
  | "Besi Beton"
  | "Baja Profil"
  | "Pipa, Hollow & Plat"
  | "Wiremesh & Baja Ringan";

export interface PriceRow {
  id: string;
  name: string;
  spec?: string;
  unit: string;
  price: number;
}

export interface PriceCategoryTable {
  id: string;
  title: string;
  group: SteelPriceGroup;
  note: string;
  featuredOnHome?: boolean;
  items: PriceRow[];
}

export const STEEL_PRICE_GROUPS: Array<SteelPriceGroup | "Semua"> = [
  "Semua",
  "Besi Beton",
  "Baja Profil",
  "Pipa, Hollow & Plat",
  "Wiremesh & Baja Ringan",
];

export const UNIT_LEGEND: Array<{ code: string; meaning: string }> = [
  { code: "btg (12 m)", meaning: "Batang standar 12 meter (Besi Beton Polos/Ulir SNI, WF, H-Beam)" },
  { code: "btg (6 m)", meaning: "Batang standar 6 meter (UNP, CNP, Siku, Hollow, Pipa Besi, Baja Ringan)" },
  { code: "lbr", meaning: "Lembar utuh (Wiremesh 2,1 x 5,4 m; Plat Hitam & Bordes 122 x 244 cm)" },
  { code: "m1", meaning: "Meter lari panjang (Bondek floordeck & atap Spandek lebar efektif)" },
  { code: "dus / kg", meaning: "Kemasan dus 5 kg (elektroda las), dus 1000 pcs (sekrup), atau per kilogram (bendrat/strip)" },
  { code: "SNI", meaning: "Mengacu ukuran & toleransi Standar Nasional Indonesia (konfirmasi full/toleransi saat order)" },
];

export const PRICELIST_TABLES: PriceCategoryTable[] = [
  {
    id: "besi-beton-ulir",
    title: "Besi Beton Ulir SNI",
    group: "Besi Beton",
    note: "Panjang standar 12 m · Deformed Bar",
    featuredOnHome: true,
    items: [
      { id: "bu-d10", name: "Besi Ulir D10 SNI", spec: "12 m", unit: "btg", price: 92000 },
      { id: "bu-d13", name: "Besi Ulir D13 SNI", spec: "12 m", unit: "btg", price: 148000 },
      { id: "bu-d16", name: "Besi Ulir D16 SNI", spec: "12 m", unit: "btg", price: 224000 },
      { id: "bu-d19", name: "Besi Ulir D19 SNI", spec: "12 m", unit: "btg", price: 318000 },
      { id: "bu-d22", name: "Besi Ulir D22 SNI", spec: "12 m", unit: "btg", price: 428000 },
      { id: "bu-d25", name: "Besi Ulir D25 SNI", spec: "12 m", unit: "btg", price: 552000 },
      { id: "bu-d29", name: "Besi Ulir D29 SNI", spec: "12 m", unit: "btg", price: 745000 },
      { id: "bu-d32", name: "Besi Ulir D32 SNI", spec: "12 m", unit: "btg", price: 910000 },
    ],
  },
  {
    id: "besi-beton-polos",
    title: "Besi Beton Polos SNI",
    group: "Besi Beton",
    note: "Panjang standar 12 m · Plain Bar",
    items: [
      { id: "bp-6", name: "Besi Polos 6 mm SNI", spec: "12 m", unit: "btg", price: 36000 },
      { id: "bp-8", name: "Besi Polos 8 mm SNI", spec: "12 m", unit: "btg", price: 54000 },
      { id: "bp-10", name: "Besi Polos 10 mm SNI", spec: "12 m", unit: "btg", price: 85000 },
      { id: "bp-12", name: "Besi Polos 12 mm SNI", spec: "12 m", unit: "btg", price: 118000 },
      { id: "bp-14", name: "Besi Polos 14 mm SNI", spec: "12 m", unit: "btg", price: 168000 },
      { id: "bp-16", name: "Besi Polos 16 mm SNI", spec: "12 m", unit: "btg", price: 218000 },
      { id: "bp-19", name: "Besi Polos 19 mm SNI", spec: "12 m", unit: "btg", price: 310000 },
      { id: "bp-22", name: "Besi Polos 22 mm SNI", spec: "12 m", unit: "btg", price: 418000 },
      { id: "bp-25", name: "Besi Polos 25 mm SNI", spec: "12 m", unit: "btg", price: 545000 },
    ],
  },
  {
    id: "baja-wf",
    title: "Baja Profil WF (Wide Flange)",
    group: "Baja Profil",
    note: "Panjang standar 12 m · Struktur Utama",
    featuredOnHome: true,
    items: [
      { id: "wf-100", name: "WF 100 x 50 x 5 x 7", spec: "12 m", unit: "btg", price: 1680000 },
      { id: "wf-125", name: "WF 125 x 60 x 6 x 8", spec: "12 m", unit: "btg", price: 2050000 },
      { id: "wf-150", name: "WF 150 x 75 x 5 x 7", spec: "12 m", unit: "btg", price: 2350000 },
      { id: "wf-200", name: "WF 200 x 100 x 5,5 x 8", spec: "12 m", unit: "btg", price: 3750000 },
      { id: "wf-250", name: "WF 250 x 125 x 6 x 9", spec: "12 m", unit: "btg", price: 5350000 },
      { id: "wf-300", name: "WF 300 x 150 x 6,5 x 9", spec: "12 m", unit: "btg", price: 7350000 },
      { id: "wf-350", name: "WF 350 x 175 x 7 x 11", spec: "12 m", unit: "btg", price: 9850000 },
      { id: "wf-400", name: "WF 400 x 200 x 8 x 13", spec: "12 m", unit: "btg", price: 13800000 },
    ],
  },
  {
    id: "baja-hbeam",
    title: "Baja Profil H-Beam",
    group: "Baja Profil",
    note: "Panjang standar 12 m · Kolom Berat",
    items: [
      { id: "hb-100", name: "H-Beam 100 x 100 x 6 x 8", spec: "12 m", unit: "btg", price: 3020000 },
      { id: "hb-125", name: "H-Beam 125 x 125 x 6,5 x 9", spec: "12 m", unit: "btg", price: 4250000 },
      { id: "hb-150", name: "H-Beam 150 x 150 x 7 x 10", spec: "12 m", unit: "btg", price: 5780000 },
      { id: "hb-175", name: "H-Beam 175 x 175 x 7,5 x 11", spec: "12 m", unit: "btg", price: 7350000 },
      { id: "hb-200", name: "H-Beam 200 x 200 x 8 x 12", spec: "12 m", unit: "btg", price: 8900000 },
      { id: "hb-250", name: "H-Beam 250 x 250 x 9 x 14", spec: "12 m", unit: "btg", price: 13600000 },
      { id: "hb-300", name: "H-Beam 300 x 300 x 10 x 15", spec: "12 m", unit: "btg", price: 18200000 },
    ],
  },
  {
    id: "kanal-unp",
    title: "Besi Kanal UNP (Kanal U)",
    group: "Baja Profil",
    note: "Panjang standar 6 m",
    items: [
      { id: "unp-50", name: "UNP 50 x 38 x 5", spec: "6 m", unit: "btg", price: 225000 },
      { id: "unp-65", name: "UNP 65 x 42 x 5", spec: "6 m", unit: "btg", price: 345000 },
      { id: "unp-80", name: "UNP 80 x 45 x 5", spec: "6 m", unit: "btg", price: 385000 },
      { id: "unp-100", name: "UNP 100 x 50 x 5", spec: "6 m", unit: "btg", price: 515000 },
      { id: "unp-120", name: "UNP 120 x 55 x 6", spec: "6 m", unit: "btg", price: 740000 },
      { id: "unp-150", name: "UNP 150 x 75 x 6,5", spec: "6 m", unit: "btg", price: 1450000 },
      { id: "unp-200", name: "UNP 200 x 80 x 7,5", spec: "6 m", unit: "btg", price: 1980000 },
    ],
  },
  {
    id: "kanal-cnp",
    title: "Besi Kanal CNP (Gording)",
    group: "Baja Profil",
    note: "Panjang standar 6 m",
    items: [
      { id: "cnp-60-16", name: "CNP 60 x 30 x 1,6 mm", spec: "6 m", unit: "btg", price: 118000 },
      { id: "cnp-75-16", name: "CNP 75 x 35 x 1,6 mm", spec: "6 m", unit: "btg", price: 132000 },
      { id: "cnp-75-20", name: "CNP 75 x 35 x 2,0 mm", spec: "6 m", unit: "btg", price: 162000 },
      { id: "cnp-100-18", name: "CNP 100 x 50 x 1,8 mm", spec: "6 m", unit: "btg", price: 215000 },
      { id: "cnp-100-23", name: "CNP 100 x 50 x 2,3 mm", spec: "6 m", unit: "btg", price: 278000 },
      { id: "cnp-125-20", name: "CNP 125 x 50 x 2,0 mm", spec: "6 m", unit: "btg", price: 285000 },
      { id: "cnp-150-23", name: "CNP 150 x 50 x 2,3 mm", spec: "6 m", unit: "btg", price: 368000 },
    ],
  },
  {
    id: "besi-siku",
    title: "Besi Siku Sama Kaki",
    group: "Baja Profil",
    note: "Panjang standar 6 m",
    items: [
      { id: "sk-30-3", name: "Besi Siku 30 x 30 x 3 mm", spec: "6 m", unit: "btg", price: 88000 },
      { id: "sk-40-3", name: "Besi Siku 40 x 40 x 3 mm", spec: "6 m", unit: "btg", price: 125000 },
      { id: "sk-40-4", name: "Besi Siku 40 x 40 x 4 mm", spec: "6 m", unit: "btg", price: 162000 },
      { id: "sk-50-4", name: "Besi Siku 50 x 50 x 4 mm", spec: "6 m", unit: "btg", price: 198000 },
      { id: "sk-50-5", name: "Besi Siku 50 x 50 x 5 mm", spec: "6 m", unit: "btg", price: 248000 },
      { id: "sk-60-6", name: "Besi Siku 60 x 60 x 6 mm", spec: "6 m", unit: "btg", price: 385000 },
      { id: "sk-70-7", name: "Besi Siku 70 x 70 x 7 mm", spec: "6 m", unit: "btg", price: 545000 },
      { id: "sk-100-10", name: "Besi Siku 100 x 100 x 10 mm", spec: "6 m", unit: "btg", price: 1180000 },
    ],
  },
  {
    id: "hollow-galvanis",
    title: "Besi Hollow Galvanis",
    group: "Pipa, Hollow & Plat",
    note: "Panjang standar 6 m · Anti Karat",
    featuredOnHome: true,
    items: [
      { id: "hg-2040-12", name: "Hollow Galvanis 20 x 40", spec: "1,2 mm · 6 m", unit: "btg", price: 118000 },
      { id: "hg-3030-12", name: "Hollow Galvanis 30 x 30", spec: "1,2 mm · 6 m", unit: "btg", price: 125000 },
      { id: "hg-4040-14", name: "Hollow Galvanis 40 x 40", spec: "1,4 mm · 6 m", unit: "btg", price: 168000 },
      { id: "hg-4060-16", name: "Hollow Galvanis 40 x 60", spec: "1,6 mm · 6 m", unit: "btg", price: 242000 },
      { id: "hg-4080-16", name: "Hollow Galvanis 40 x 80", spec: "1,6 mm · 6 m", unit: "btg", price: 298000 },
      { id: "hg-5050-18", name: "Hollow Galvanis 50 x 50", spec: "1,8 mm · 6 m", unit: "btg", price: 288000 },
      { id: "hg-50100-20", name: "Hollow Galvanis 50 x 100", spec: "2,0 mm · 6 m", unit: "btg", price: 475000 },
    ],
  },
  {
    id: "hollow-hitam",
    title: "Besi Hollow Hitam",
    group: "Pipa, Hollow & Plat",
    note: "Panjang standar 6 m · Rangka & Kanopi",
    items: [
      { id: "hh-2040-12", name: "Hollow Hitam 20 x 40", spec: "1,2 mm · 6 m", unit: "btg", price: 102000 },
      { id: "hh-3030-12", name: "Hollow Hitam 30 x 30", spec: "1,2 mm · 6 m", unit: "btg", price: 108000 },
      { id: "hh-4040-14", name: "Hollow Hitam 40 x 40", spec: "1,4 mm · 6 m", unit: "btg", price: 148000 },
      { id: "hh-4060-16", name: "Hollow Hitam 40 x 60", spec: "1,6 mm · 6 m", unit: "btg", price: 215000 },
      { id: "hh-4080-16", name: "Hollow Hitam 40 x 80", spec: "1,6 mm · 6 m", unit: "btg", price: 265000 },
      { id: "hh-50100-20", name: "Hollow Hitam 50 x 100", spec: "2,0 mm · 6 m", unit: "btg", price: 425000 },
    ],
  },
  {
    id: "pipa-besi",
    title: "Pipa Besi Hitam & Galvanis",
    group: "Pipa, Hollow & Plat",
    note: "Panjang standar 6 m · Medium / Sch",
    items: [
      { id: "ph-05", name: "Pipa Hitam 1/2 inci", spec: "1,8 mm · 6 m", unit: "btg", price: 122000 },
      { id: "ph-075", name: "Pipa Hitam 3/4 inci", spec: "1,8 mm · 6 m", unit: "btg", price: 162000 },
      { id: "ph-10", name: "Pipa Hitam 1 inci", spec: "2,0 mm · 6 m", unit: "btg", price: 235000 },
      { id: "ph-15", name: "Pipa Hitam 1 1/2 inci", spec: "2,2 mm · 6 m", unit: "btg", price: 365000 },
      { id: "ph-20", name: "Pipa Hitam 2 inci", spec: "2,3 mm · 6 m", unit: "btg", price: 495000 },
      { id: "ph-30", name: "Pipa Hitam 3 inci", spec: "2,8 mm · 6 m", unit: "btg", price: 860000 },
      { id: "ph-40", name: "Pipa Hitam 4 inci", spec: "3,0 mm · 6 m", unit: "btg", price: 1280000 },
      { id: "pg-10", name: "Pipa Galvanis 1 inci", spec: "Medium · 6 m", unit: "btg", price: 285000 },
      { id: "pg-20", name: "Pipa Galvanis 2 inci", spec: "Medium · 6 m", unit: "btg", price: 595000 },
      { id: "pg-30", name: "Pipa Galvanis 3 inci", spec: "Medium · 6 m", unit: "btg", price: 980000 },
    ],
  },
  {
    id: "plat-hitam-bordes",
    title: "Plat Besi Hitam, Bordes & Strip",
    group: "Pipa, Hollow & Plat",
    note: "Ukuran plat 122 x 244 cm (4' x 8')",
    items: [
      { id: "pl-12", name: "Plat Hitam 1,2 mm", spec: "122 x 244 cm", unit: "lbr", price: 398000 },
      { id: "pl-20", name: "Plat Hitam 2,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 510000 },
      { id: "pl-30", name: "Plat Hitam 3,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 825000 },
      { id: "pl-40", name: "Plat Hitam 4,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 1060000 },
      { id: "pl-50", name: "Plat Hitam 5,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 1350000 },
      { id: "pl-60", name: "Plat Hitam 6,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 1640000 },
      { id: "pl-80", name: "Plat Hitam 8,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 2180000 },
      { id: "pl-100", name: "Plat Hitam 10 mm", spec: "122 x 244 cm", unit: "lbr", price: 2740000 },
      { id: "pb-20", name: "Plat Bordes Kembang 2,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 745000 },
      { id: "pb-30", name: "Plat Bordes Kembang 3,0 mm", spec: "122 x 244 cm", unit: "lbr", price: 1185000 },
      { id: "bs-304", name: "Besi Strip 30 x 4 mm", spec: "Panjang 6 m", unit: "btg", price: 82000 },
    ],
  },
  {
    id: "wiremesh-bondek",
    title: "Wiremesh SNI & Bondek",
    group: "Wiremesh & Baja Ringan",
    note: "Wiremesh 2,1 x 5,4 m; Bondek lebar 1 m",
    items: [
      { id: "wm-m5", name: "Wiremesh M5 SNI", spec: "2,1 x 5,4 m", unit: "lbr", price: 215000 },
      { id: "wm-m6", name: "Wiremesh M6 SNI", spec: "2,1 x 5,4 m", unit: "lbr", price: 285000 },
      { id: "wm-m7", name: "Wiremesh M7 SNI", spec: "2,1 x 5,4 m", unit: "lbr", price: 395000 },
      { id: "wm-m8", name: "Wiremesh M8 SNI", spec: "2,1 x 5,4 m", unit: "lbr", price: 525000 },
      { id: "wm-m10", name: "Wiremesh M10 SNI", spec: "2,1 x 5,4 m", unit: "lbr", price: 840000 },
      { id: "bd-065", name: "Bondek Galvalum 0,65 mm", spec: "Lebar efektif 1 m", unit: "m1", price: 112000 },
      { id: "bd-075", name: "Bondek Galvalum 0,75 mm", spec: "Lebar efektif 1 m", unit: "m1", price: 122000 },
      { id: "bd-100", name: "Bondek Galvalum 1,00 mm", spec: "Lebar efektif 1 m", unit: "m1", price: 165000 },
    ],
  },
  {
    id: "baja-ringan-spandek",
    title: "Baja Ringan & Atap Spandek",
    group: "Wiremesh & Baja Ringan",
    note: "Kanal & reng 6 m; Spandek per m1",
    items: [
      { id: "br-c75-65", name: "Kanal C75 Baja Ringan", spec: "0,65 mm · 6 m", unit: "btg", price: 76000 },
      { id: "br-c75-75", name: "Kanal C75 Baja Ringan", spec: "0,75 mm · 6 m", unit: "btg", price: 88000 },
      { id: "br-c75-100", name: "Kanal C75 Baja Ringan", spec: "1,00 mm · 6 m", unit: "btg", price: 118000 },
      { id: "br-reng-45", name: "Reng Baja Ringan Asimetris", spec: "0,45 mm · 6 m", unit: "btg", price: 42000 },
      { id: "sp-030", name: "Spandek Zincalume 0,30 mm", spec: "Lebar 1 m", unit: "m1", price: 56000 },
      { id: "sp-035", name: "Spandek Berpasir 0,35 mm", spec: "Meredam hujan", unit: "m1", price: 78000 },
      { id: "gm-pasir", name: "Genteng Metal Berpasir", spec: "2 x 4 daun", unit: "lbr", price: 52000 },
      { id: "af-woven", name: "Aluminium Foil Woven", spec: "1,2 x 50 m", unit: "roll", price: 420000 },
    ],
  },
  {
    id: "kawat-las-aksesori",
    title: "Kawat, Elektroda Las & Pengikat",
    group: "Wiremesh & Baja Ringan",
    note: "Perlengkapan fabrikasi & pemasangan baja",
    items: [
      { id: "kw-bendrat", name: "Kawat Beton / Bendrat", spec: "Pengikat tulangan", unit: "kg", price: 27000 },
      { id: "kw-bwg16", name: "Kawat Galvanis BWG 16", spec: "Per kg", unit: "kg", price: 32000 },
      { id: "el-nikko-26", name: "Elektroda Nikko Steel RD-260", spec: "2,6 mm · dus 5 kg", unit: "dus", price: 142000 },
      { id: "el-nikko-32", name: "Elektroda Nikko Steel RD-260", spec: "3,2 mm · dus 5 kg", unit: "dus", price: 138000 },
      { id: "el-lb52", name: "Elektroda Kobelco LB-52U", spec: "Struktural · dus 5 kg", unit: "dus", price: 295000 },
      { id: "sk-sds", name: "Sekrup Baja Ringan SDS", spec: "Isi 1000 pcs", unit: "dus", price: 115000 },
      { id: "db-m12", name: "Dynabolt M12 x 100 mm", spec: "Angkur plat baja", unit: "pcs", price: 4800 },
      { id: "ab-m16", name: "Baut Angkur L M16 x 500 mm", spec: "Fondasi kolom WF", unit: "pcs", price: 46000 },
    ],
  },
];

export const TOTAL_PRICELIST_ITEMS = PRICELIST_TABLES.reduce(
  (sum, table) => sum + table.items.length,
  0
);

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
