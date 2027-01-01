# DESIGN.md: PD Saudara, Toko Besi & Baja Bandung

**Dial:** `ENERGY 3 / RHYTHM 3 / MOTION 3`

**Design Read:**
Reading this as: Editorial industrial steel and iron storefront plus dedicated 112-item pricelist for contractors, welding workshops, and homeowners in Bandung, crafted in a sharp pure-white architectural drafting language with chamfered cuts, diagonal hatch stripes, custom technical line drawings, scroll-driven GSAP choreography, and a rotating Three.js steel assembly (plus full dark-mode toggle), dial `ENERGY 3 / RHYTHM 3 / MOTION 3`.

> **Data Boundary & Scope:** Implementasi Next.js di `/Users/cansaragih/Documents/PROJECT/CLIENT/TOKO BANGUNAN` berfokus 100% pada **Toko Besi & Baja** (`PD Saudara`). Alamat resmi: `Jl. Prof. drg. Soeria Soemantri No.43, Sukawarna, Kec. Sukajadi, Kota Bandung, Jawa Barat 40164`. Default tema adalah **Light Mode** putih bersih dengan toggle **Dark Mode** penuh. Data toko yang belum tersedia ditandai eksplisit sebagai placeholder (`[NO WHATSAPP TOKO]`, `[EMAIL TOKO]`, `[JAM OPERASIONAL: SENIN - SABTU]`, dan `harga acuan contoh`).

---

## 1. Kalibrasi Langsung dari Video 2 (`RANGKA`) & Video 4 (`Kandang Tujuh`)

1. **Hero Terang Instan di Viewport Pertama (Video 2 + Video 4):** Bagian atas berupa 5 strip foto gudang baja interaktif edge-to-edge (1 foto lebar + 4 strip bernomor `01` sampai `05` dengan label vertikal dan caption pojok beraksen arsir diagonal). Bagian bawah putih bersih: headline pendek tebal dengan garis bawah marker oranye di kiri, dan pemilih cepat kategori baja + tombol chamfered ke `/daftar-harga` di kanan.
2. **Geometri Arsitektural Tajam (Nol Rounded SaaS Card):** Permukaan memakai sudut `0px` sampai `2px`, potongan sudut chamfered 45 derajat (`clip-path`), siku L oranye di sudut kartu utama, border hairline 1px, dan pita arsir diagonal oranye-hitam.
3. **Tipografi & Bahasa Manusia (`/antislop-copywriting`):** Judul section ringkas 3 sampai 6 kata (`clamp(2rem, 3.7vw, 3.25rem)`, weight `800`, tracking `-0.04em`), subjudul kompak `14px` sampai `15px` maksimal `36ch`, kalimat aktif lugas tanpa buzzword pemasaran dan tanpa tanda em dash.
4. **Animasi ScrollTrigger di Setiap Section (Lenis + GSAP + Three.js):** Progress stripe diagonal di bawah navbar; panorama garis gudang baja bergerak horizontal mengikuti scroll; stroke-draw pada sketsa SVG; manifesto menyala kata demi kata; rotasi rakitan baja 3D Three.js dan progres 4 langkah tersinkron scroll; slide judul pada band gelap; parallax halus di mosaik foto; serta gambar rute pada sketsa peta Sukajadi.

---

## 2. Sistem Warna & Verifikasi Kontras WCAG 2.1 (Default Light Mode)

Palet dibatasi pada **2 netral arsitektural** (Kertas Putih/Drafting & Hijau-Baja Gelap) + **1 aksen oranye-tempa**.

| Mode | Pasangan Warna | Hex | Rasio Kontras | Status |
|---|---|---|---|---|
| Light (Default) | Teks Utama di Putih | `#0D1914` / `#FFFFFF` | **17.85:1** | PASS AAA |
| Light (Default) | Teks Utama di Kanvas | `#0D1914` / `#F7F8F5` | **16.74:1** | PASS AAA |
| Light (Default) | Teks Sekunder di Putih | `#3A4640` / `#FFFFFF` | **9.66:1** | PASS AAA |
| Light (Default) | Teks Muted di Putih | `#525E58` / `#FFFFFF` | **6.45:1** | PASS AA |
| Light (Default) | Teks Muted di Surface Alt | `#49554F` / `#ECEEE9` | **6.62:1** | PASS AA |
| Light (Default) | Border Kontrol di Putih | `#68736D` / `#FFFFFF` | **4.79:1** | PASS WCAG 1.4.11 |
| Light (Default) | Aksen di Putih | `#BD4312` / `#FFFFFF` | **5.28:1** | PASS AA |
| Light (Default) | Teks Putih di Tombol Aksen | `#FFFFFF` / `#BD4312` | **5.28:1** | PASS AA |
| Dark Contrast Band | Teks Utama di Band Gelap | `#F4F7F5` / `#0D1D17` | **16.12:1** | PASS AAA |
| Dark Contrast Band | Teks Muted di Band Gelap | `#A6B5AE` / `#0D1D17` | **8.02:1** | PASS AAA |
| Dark Contrast Band | Aksen di Band Gelap | `#F06A2B` / `#0D1D17` | **5.66:1** | PASS AA |
| Dark Mode | Teks Utama di Kanvas Gelap | `#F3F5F1` / `#0C1511` | **17.04:1** | PASS AAA |
| Dark Mode | Teks Muted di Surface Gelap | `#95A39C` / `#14201B` | **6.34:1** | PASS AA |
| Dark Mode | Border Kontrol Gelap | `#64756D` / `#0C1511` | **3.84:1** | PASS WCAG 1.4.11 |
| Dark Mode | Teks Gelap di Tombol Aksen | `#0C1511` / `#F06A2B` | **6.04:1** | PASS AA |

---

## 3. Struktur 12 Section Beranda (`/`) + Halaman `/daftar-harga`

1. **Navbar Full-Width + Scroll Hazard Progress Bar** (`64px`, putih bersih, logo geometris H-Beam, link nyata, tombol toggle tema, CTA chamfered split-arrow `Daftar Harga`).
2. **Hero 5-Strip Interaktif + Quick Lookup (`#gerbang`, Video 2 + Video 4):** 5 strip foto gudang baja interaktif di atas + headline bold dengan garis marker oranye & pemilih kategori cepat ke `/daftar-harga` di bawah.
3. **3 Kartu Fakta Standar Baja + Panorama Gudang Baja Scroll Horizontal (`#standar`, Video 4 + Video 2):** `12 m`, `14 tabel (112 produk)`, `6 m` dalam kartu chamfered + diagram SVG, disambung strip panorama gudang baja yang bergeser mulus saat di-scroll.
4. **Manifesto Word-Reveal + Sketsa Sambungan Portal WF (`#manifesto`, Video 2):** Teks menyala kata demi kata di kiri + diagram garis teknis sambungan kolom WF yang tergambar saat di-scroll.
5. **Sorotan Mendalam 2 Profil Utama (`#profil`, Video 4):** 2 kartu editorial lebar penuh (Besi Beton SNI & Baja Profil WF/H-Beam) dengan sketsa isometrik baja, tabel spesifikasi 2x2, siku L oranye, dan foto stok.
6. **4 Strip Lini Stok Interaktif (`#produk`, Video 4):** Galeri 4 panel vertikal-ke-lebar (`1 Besi Beton`, `2 WF & H-Beam`, `3 Kanal, Pipa & Hollow`, `4 Plat, Wiremesh & Baja Ringan`) dengan tab bernomor berarsir diagonal.
7. **Rakitan 3D Baja Berputar + 4 Langkah Pesan (`#alur`, Video 2):** Three.js 3D rakitan WF, besi ulir, pipa, hollow, UNP, dan wiremesh tersinkron scroll + 4 langkah bernomor + tombol `Jeda 3D`.
8. **Band Gelap Kontras: Cuplikan 3 Tabel Harga (`#cuplikan-harga`, Video 2 + Video 4):** Band `#0D1D17` dengan judul slide-in, 3 tabel berdampingan (kartu tengah beraksen oranye-tempa), dan tombol chamfered menuju `/daftar-harga`.
9. **Mosaik 5 Sudut Gudang Baja (`#gudang`, Video 2):** Grid foto asimetris dengan caption pojok berarsir diagonal dan parallax halus saat di-scroll.
10. **Aturan Kirim & Potong Jelas di Depan (`#aturan`, Video 4):** 4 kartu aturan praktis pengiriman 12 m, cek SNI, potong gambar kerja, dan bongkar proyek dengan ikon sketsa garis.
11. **Lokasi Sukajadi Bandung + Sketsa Peta & Google Maps (`#lokasi`, Video 4):** Tabel hairline alamat resmi & jam operasional + tombol salin/Maps di kiri; sketsa peta blok Sukajadi (bisa dialihkan ke Google Maps embed interaktif) di kanan.
12. **Tanya Jawab + Form Tabbed Tanya Stok (`#bantuan`, Video 2 + Video 4) & Footer Wireframe Gudang Baja:** FAQ teknis di kiri, form tabbed non-e-commerce di kanan, ditutup footer gelap dengan wireframe gudang crane baja dan wordmark penuh `PD SAUDARA`.

---

## 4. Alasan Keputusan Teknis (R-31, R-39, R-40)

- **Tipografi (`Plus Jakarta Sans` + `IBM Plex Sans`):** Display tegas modern buatan desainer Indonesia berpadu angka tabular presisi untuk diameter mm dan harga Rupiah (R-06).
- **Sudut Tajam & Chamfered 45°:** Meniru potongan plat dan profil baja serta estetika kertas gambar kerja Video 2 & Video 4, menghindari kesan kartu SaaS membulat seragam (R-11).
- **Scroll Choreography Terkontrol:** Setiap section menggunakan `GSAP ScrollTrigger` GPU-friendly (`transform`, `opacity`, `strokeDashoffset`) dan langsung berhenti bersih di `prefers-reduced-motion: reduce`; rotasi 3D memiliki tombol `Jeda 3D` (R-19, R-39).
- **Performa & Media:** Hero memakai `<img fetchPriority="high" loading="eager">` dengan dimensi eksplisit `1344x756`; seluruh foto bawah lipatan memakai `loading="lazy"`; WebGL berhenti saat di luar viewport via `IntersectionObserver` (R-40).
