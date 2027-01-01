import type { SteelPriceGroup } from "./pricelist";

export interface HeroStripItem {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  caption: string;
  priceGroup: SteelPriceGroup;
  image: string;
  imageAlt: string;
}

export interface SteelDeepDiveItem {
  id: string;
  badge: string;
  tagNote: string;
  title: string;
  summary: string;
  closingNote: string;
  priceGroup: SteelPriceGroup;
  image: string;
  imageAlt: string;
  diagramType: "rebar" | "wf";
  specs: Array<{ label: string; value: string; sub: string; featured?: boolean }>;
}

export interface SteelShowcasePanel {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  priceGroup: SteelPriceGroup;
  image: string;
  imageAlt: string;
  specs: Array<{ label: string; value: string }>;
  note: string;
}

export interface OrderStepItem {
  number: string;
  title: string;
  description: string;
  focusPart: "wf" | "rebar" | "pipe" | "wiremesh";
}

export interface YardCornerItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  priceGroup: SteelPriceGroup;
}

export interface DeliveryRuleItem {
  id: string;
  title: string;
  summary: string;
  icon: "truck" | "caliper" | "cut" | "check";
  image?: string;
  imageAlt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  icon: "sni" | "truck" | "price" | "cut" | "store";
}

export const STORE_INFO = {
  name: "PD Saudara",
  tagline: "Toko Besi & Baja Bandung",
  address:
    "Jl. Prof. drg. Soeria Soemantri No.43, Sukawarna, Kec. Sukajadi, Kota Bandung, Jawa Barat 40164",
  shortAddress: "Jl. Prof. drg. Soeria Soemantri No.43, Sukajadi, Bandung",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Prof.+drg.+Soeria+Soemantri+No.43%2C+Sukawarna%2C+Kec.+Sukajadi%2C+Kota+Bandung%2C+Jawa+Barat+40164",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Jl.+Prof.+drg.+Soeria+Soemantri+No.43,+Sukawarna,+Kec.+Sukajadi,+Kota+Bandung,+Jawa+Barat+40164&output=embed",
  hoursPlaceholder: "[JAM OPERASIONAL: SENIN - SABTU]",
  whatsappPlaceholder: "[NO WHATSAPP TOKO]",
  emailPlaceholder: "[EMAIL TOKO]",
} as const;

export const HERO_STRIPS: HeroStripItem[] = [
  {
    id: "gudang-wf",
    code: "01",
    shortLabel: "WF & H-Beam",
    title: "Baja profil WF & H-Beam 12 m",
    caption: "WF 100 sampai WF 400, batang lurus standar pabrik",
    priceGroup: "Baja Profil",
    image: "/images/steel-hero-hall.jpg",
    imageAlt: "Lorong utama gudang rangka baja WF di cahaya pagi",
  },
  {
    id: "besi-beton",
    code: "02",
    shortLabel: "Besi Beton",
    title: "Besi beton polos & ulir SNI",
    caption: "Diameter 6 mm sampai 32 mm, panjang 12 meter per batang",
    priceGroup: "Besi Beton",
    image: "/images/steel-rebar-bundles.jpg",
    imageAlt: "Ikatan besi beton ulir dan polos SNI tersusun rapi di rak gudang",
  },
  {
    id: "kanal-hollow",
    code: "03",
    shortLabel: "Kanal & Pipa",
    title: "UNP, CNP, hollow & pipa besi",
    caption: "Stok panjang 6 meter untuk gording, kanopi, dan pagar",
    priceGroup: "Pipa, Hollow & Plat",
    image: "/images/steel-pipes-hollow.jpg",
    imageAlt: "Lorong rak pipa besi galvanis, pipa hitam, dan besi hollow",
  },
  {
    id: "plat-wiremesh",
    code: "04",
    shortLabel: "Plat & Mesh",
    title: "Plat hitam, bordes & wiremesh",
    caption: "Plat 4'x8', bordes anti selip, wiremesh M5 sampai M10",
    priceGroup: "Wiremesh & Baja Ringan",
    image: "/images/steel-plates-wiremesh.jpg",
    imageAlt: "Tumpukan plat besi hitam, bordes kembang, wiremesh, dan bondek",
  },
  {
    id: "baja-ringan",
    code: "05",
    shortLabel: "Baja Ringan",
    title: "Kanal C75, reng & atap spandek",
    caption: "Galvalum, sekrup SDS, bendrat, sampai elektroda las",
    priceGroup: "Wiremesh & Baja Ringan",
    image: "/images/steel-truss-galvalum.jpg",
    imageAlt: "Susunan kanal baja ringan galvalum dan lembaran spandek di gudang",
  },
];

export const STEEL_DEEP_DIVES: SteelDeepDiveItem[] = [
  {
    id: "dive-wf",
    badge: "Baja Profil",
    tagNote: "Panjang pabrik 12 m",
    title: "WF & H-Beam",
    summary:
      "Untuk kolom gudang, bentang ruko, mezzanine, dan rangka portal baja yang butuh momen pikul tinggi.",
    closingNote:
      "Tersedia pilihan ukuran WF 100 sampai WF 400 serta H-Beam 100 sampai 300. Cek stok harian sebelum jadwalkan truk.",
    priceGroup: "Baja Profil",
    image: "/images/steel-wf-hbeam.jpg",
    imageAlt: "Tumpukan balok baja profil WF dan H-Beam 12 meter di gudang besi",
    diagramType: "wf",
    specs: [
      { label: "Rentang WF", value: "100 - 400", sub: "mm tinggi profil", featured: true },
      { label: "Panjang utuh", value: "12 meter", sub: "per batang standar" },
      { label: "Pendamping", value: "UNP & CNP", sub: "gording & rangka tepi" },
      { label: "Sambungan", value: "Plat & Angkur", sub: "plat 6-10 mm, baut M16" },
    ],
  },
  {
    id: "dive-rebar",
    badge: "Besi Beton",
    tagNote: "Toleransi jelas di awal",
    title: "Polos & Ulir SNI",
    summary:
      "Tulangan pokok kolom, balok, sloof, hingga pelat lantai. Spesifikasi diameter dan merek dijelaskan sebelum muat.",
    closingNote:
      "Bisa pesan satu ukuran saja atau campur dengan wiremesh, bondek, dan kawat bendrat dalam satu kiriman.",
    priceGroup: "Besi Beton",
    image: "/images/steel-rebar-bundles.jpg",
    imageAlt: "Susunan ikatan besi beton ulir dan polos SNI 12 meter",
    diagramType: "rebar",
    specs: [
      { label: "Diameter", value: "6 - 32 mm", sub: "polos & ulir SNI", featured: true },
      { label: "Panjang utuh", value: "12 meter", sub: "tekuk atau lurus" },
      { label: "Pasangan dak", value: "Wiremesh", sub: "M5 sampai M10 SNI" },
      { label: "Pengikat", value: "Bendrat", sub: "kawat beton per kg" },
    ],
  },
];

export const STEEL_SHOWCASE_PANELS: SteelShowcasePanel[] = [
  {
    id: "besi-beton",
    code: "1",
    shortLabel: "Besi Beton",
    title: "Besi Beton SNI",
    subtitle: "Polos 6-25 mm dan ulir D10-D32 untuk fondasi, sloof, dan kolom.",
    priceGroup: "Besi Beton",
    image: "/images/steel-rebar-bundles.jpg",
    imageAlt: "Susunan ikatan besi beton ulir dan polos SNI rapi di rak gudang baja",
    specs: [
      { label: "Diameter", value: "6 mm - 32 mm" },
      { label: "Panjang", value: "12 meter / btg" },
    ],
    note: "Ukuran dan toleransi SNI dikonfirmasi di awal sebelum barang naik truk.",
  },
  {
    id: "wf-hbeam",
    code: "2",
    shortLabel: "WF & H-Beam",
    title: "WF, H-Beam & Kanal",
    subtitle: "Balok utama bentang lebar, kolom struktur, hingga gording UNP dan CNP.",
    priceGroup: "Baja Profil",
    image: "/images/steel-wf-hbeam.jpg",
    imageAlt: "Tumpukan balok baja profil WF dan H-Beam 12 meter di gudang besi",
    specs: [
      { label: "Profil berat", value: "WF 100 - WF 400" },
      { label: "Kanal", value: "UNP 50-200 · CNP 60-150" },
    ],
    note: "Bisa kirim batang utuh 12 m atau koordinasi potong mengikuti gambar kerja.",
  },
  {
    id: "kanal-hollow",
    code: "3",
    shortLabel: "Pipa & Hollow",
    title: "Pipa, Hollow & Siku",
    subtitle: "Profil 6 meter hitam dan galvanis untuk bengkel las, kanopi, dan pagar.",
    priceGroup: "Pipa, Hollow & Plat",
    image: "/images/steel-pipes-hollow.jpg",
    imageAlt: "Lorong rak besi pipa galvanis, pipa hitam, hollow kotak, dan siku",
    specs: [
      { label: "Panjang", value: "6 meter / btg" },
      { label: "Lapisan", value: "Hitam & Galvanis" },
    ],
    note: "Varian galvanis lebih tahan karat untuk area kanopi dan luar ruang.",
  },
  {
    id: "plat-wiremesh",
    code: "4",
    shortLabel: "Plat & Atap",
    title: "Plat, Wiremesh & Galvalum",
    subtitle: "Plat hitam, bordes kembang, wiremesh dak, bondek, C75, dan spandek.",
    priceGroup: "Wiremesh & Baja Ringan",
    image: "/images/steel-plates-wiremesh.jpg",
    imageAlt: "Tumpukan plat besi hitam, plat bordes kembang, wiremesh, dan bondek",
    specs: [
      { label: "Plat 4'x8'", value: "1,2 mm - 10 mm" },
      { label: "Cor & atap", value: "M5-M10 · Bondek · C75" },
    ],
    note: "Tersedia juga kawat bendrat, dynabolt, angkur L, dan elektroda las.",
  },
];

export const ORDER_STEPS: OrderStepItem[] = [
  {
    number: "1",
    title: "Cek ukuran di daftar harga",
    description:
      "Bandingkan diameter besi beton, profil WF, hollow, pipa, sampai plat di satu halaman tanpa login.",
    focusPart: "wf",
  },
  {
    number: "2",
    title: "Tanya stok dan harga hari ini",
    description:
      "Kirim daftar ukuran ke admin PD Saudara. Harga baja mengikuti update pabrik harian sehingga dikonfirmasi dulu sebelum kirim.",
    focusPart: "rebar",
  },
  {
    number: "3",
    title: "Sesuaikan armada dengan jalan proyek",
    description:
      "Infokan panjang batang 6 meter atau 12 meter dan lebar gang agar jenis truk pas sampai titik bongkar.",
    focusPart: "pipe",
  },
  {
    number: "4",
    title: "Besi dicek dan turun di lokasi",
    description:
      "Jumlah batang, diameter, dan ketebalan diperiksa bersama saat bongkar supaya tukang langsung lanjut pasang.",
    focusPart: "wiremesh",
  },
];

export const YARD_CORNERS: YardCornerItem[] = [
  {
    id: "yard-main",
    title: "Lorong utama struktur WF",
    caption: "Balok WF 100 sampai 400 dan H-Beam tersusun per ukuran agar muat lebih cepat.",
    image: "/images/steel-hero-hall.jpg",
    imageAlt: "Lorong utama gudang baja struktur WF di cahaya pagi",
    priceGroup: "Baja Profil",
  },
  {
    id: "yard-rebar",
    title: "Rak besi beton SNI",
    caption: "Polos 6-25 mm dan ulir D10-D32 dipisah per diameter.",
    image: "/images/steel-rebar-bundles.jpg",
    imageAlt: "Rak tumpukan besi beton ulir dan polos SNI",
    priceGroup: "Besi Beton",
  },
  {
    id: "yard-pipes",
    title: "Rak pipa & hollow 6 m",
    caption: "Pipa hitam, galvanis, hollow kotak, dan besi siku.",
    image: "/images/steel-pipes-hollow.jpg",
    imageAlt: "Rak lorong pipa besi galvanis dan besi hollow",
    priceGroup: "Pipa, Hollow & Plat",
  },
  {
    id: "yard-plates",
    title: "Tumpukan plat & wiremesh",
    caption: "Plat hitam 4'x8', bordes kembang, dan lembaran wiremesh.",
    image: "/images/steel-plates-wiremesh.jpg",
    imageAlt: "Tumpukan plat baja hitam, bordes, dan wiremesh SNI",
    priceGroup: "Wiremesh & Baja Ringan",
  },
  {
    id: "yard-galvalum",
    title: "Area baja ringan & spandek",
    caption: "Kanal C75, reng asimetris, bondek, dan spandek.",
    image: "/images/steel-truss-galvalum.jpg",
    imageAlt: "Rak kanal baja ringan galvalum dan atap spandek",
    priceGroup: "Wiremesh & Baja Ringan",
  },
];

export const DELIVERY_RULES: DeliveryRuleItem[] = [
  {
    id: "rule-12m",
    title: "Batang 12 meter & akses jalan",
    summary:
      "Besi beton dan WF utuh panjangnya 12 meter. Kalau masuk gang sempit, koordinasikan opsi tekuk atau potong dulu sebelum muat.",
    icon: "truck",
    image: "/images/steel-wf-hbeam.jpg",
    imageAlt: "Balok baja profil WF panjang 12 meter siap muat",
  },
  {
    id: "rule-sni",
    title: "Ukuran & toleransi jelas",
    summary:
      "Setiap order besi beton dijelaskan diameter asli dan pilihan SNI yang tersedia di gudang, jadi tidak tebak-tebakan saat barang datang.",
    icon: "caliper",
    image: "/images/steel-rebar-bundles.jpg",
    imageAlt: "Detail potongan ujung ikatan besi beton ulir SNI",
  },
  {
    id: "rule-price",
    title: "Harga ikut update pabrik",
    summary:
      "Angka di web adalah harga acuan contoh. Konfirmasi harga berlaku hari itu sebelum transfer atau muat barang.",
    icon: "cut",
    image: "/images/steel-plates-wiremesh.jpg",
    imageAlt: "Lembaran plat besi hitam dan bordes di gudang",
  },
  {
    id: "rule-check",
    title: "Cek fisik saat bongkar",
    summary:
      "Tukang atau mandor bisa hitung batang dan cek ketebalan langsung di lokasi bersama sopir pengiriman.",
    icon: "check",
  },
];

export const TECHNICAL_FAQS: FaqItem[] = [
  {
    id: "faq-sni",
    question: "Apakah tersedia besi beton full SNI dengan keterangan toleransinya?",
    answer:
      "Ya. Tim PD Saudara menyebutkan spesifikasi diameter, merek, dan kategori toleransi stok yang tersedia saat konfirmasi agar pas dengan hitungan struktur.",
    icon: "sni",
  },
  {
    id: "faq-kirim-12m",
    question: "Bagaimana kirim besi 12 meter kalau jalan proyek agak sempit?",
    answer:
      "Sebutkan lebar jalan dan tikungan masuk saat pesan. Tim gudang bantu pilih armada yang muat, atau atur opsi tekuk besi beton dan potong profil sesuai gambar kerja.",
    icon: "truck",
  },
  {
    id: "faq-harga-acuan",
    question: "Apakah harga di halaman Daftar Harga sudah final?",
    answer:
      "Belum. Angka di halaman Daftar Harga adalah harga acuan contoh dari kisaran pasar besi baja Indonesia. Harga final mengikuti update pabrik pada hari pemesanan.",
    icon: "price",
  },
  {
    id: "faq-eceran",
    question: "Bisakah beli campuran untuk bengkel las atau renovasi rumah?",
    answer:
      "Bisa. Tidak harus satu proyek besar. Kamu bisa campur hollow, siku, plat, besi beton, kawat bendrat, hingga elektroda las dalam satu catatan pesan.",
    icon: "cut",
  },
  {
    id: "faq-toko",
    question: "Boleh datang langsung bawa daftar BOQ atau coretan tukang?",
    answer:
      "Boleh. Datang ke Jl. Prof. drg. Soeria Soemantri No.43, Sukawarna, Kec. Sukajadi, Kota Bandung sambil membawa catatan tukang untuk cek stok fisik langsung.",
    icon: "store",
  },
];
