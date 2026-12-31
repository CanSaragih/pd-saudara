# DESIGN.md: Landing Page Toko Bangunan Modern (`[NAMA TOKO]`)

**Dial:** `ENERGY 3 / RHYTHM 3 / MOTION 3`

**Design Read:**
Reading this as: Architectural building-materials landing page for Indonesian homeowners, architects, and contractors, in a basalt-concrete editorial 3D visual language (with full travertine light mode), dial `ENERGY 3 / RHYTHM 3 / MOTION 3`.

> **Data Boundary & Scope:** Dokumen ini berisi spesifikasi desain, token terukur, arsitektur scroll-choreography, dan aturan implementasi untuk proyek Next.js di `/Users/cansaragih/Documents/PROJECT/CLIENT/TOKO BANGUNAN`. Semua identitas toko yang belum diberikan klien ditandai jujur sebagai placeholder (`[NAMA TOKO]`, `[ALAMAT TOKO]`, `[NO WHATSAPP]`, `[EMAIL]`, `[HARGA CONTOH]`) dan tidak boleh disamarkan sebagai data final (R-23, R-38).

---

## 1. Sumber Referensi Terukur (`video1.mov`) & Adaptasi Identitas

Analisis frame-by-frame dari video referensi (`video1.mov`, `3420x1974` @ `54.19 fps`, 55 detik) digunakan untuk mengambil **struktur ruang, ritme editorial, dan arsitektur motion**, lalu diterjemahkan sepenuhnya ke identitas baru milik **Toko Bangunan** (bukan meniru tema/warna Bali di video, mematuhi R-20 dan R-30).

| Elemen Referensi (`video1.mov`, skala 1440px) | Bukti Terukur di Referensi | Adaptasi untuk Toko Bangunan (`[NAMA TOKO]`) |
|---|---|---|
| Frame Hero | Inset samping `8px`, sudut membulat `~24px`, navbar 1 baris di atas frame | Dipertahankan: *framed architectural window* (`inset: 8px`, `radius: 24px`) di atas kanvas gelap agar terasa seperti pameran material |
| Hero 3D Scroll-Through | Candi Bentar 3D prosedural (Three.js, mirror kiri-kanan) di depan wordmark raksasa; kamera maju menembus celah saat scroll | **Split Architectural Portal 3D** prosedural (Three.js): dua monolit **beton ekspos (*board-formed concrete*) + relung bata terakota + profil baja H-beam** yang terbelah di tengah; kamera melaju menembus gerbang struktur menuju ruang arsitektur terang |
| Logo Morph | Kiri-atas navbar kosong di `p = 0`; wordmark hero terbang & mengecil mendarat ke kiri-atas navbar (`p = 0.15 -> 0.55`) | Dipertahankan persis dengan GSAP ScrollTrigger + FLIP/transform terukur untuk `[NAMA TOKO]` |
| Palet Dasar | Hijau hutan gelap `#09170E` + putih tulang `#F5F3EB` + aksen lime `#98AD49` | **Diubah total sesuai karakter bangunan:** Basalt Charcoal `#121311` + Warm Limestone `#F2EFE9` + Kiln Terracotta `#E57249` (dark) / `#B5411B` (light), dilengkapi toggle mode Terang/Gelap yang bekerja penuh |
| Ritme Section | Manifesto word-reveal -> tirai split kain -> accordion 4 kain -> peta 3D & rakit rute -> hotspot detail -> daftar hover bundar -> FAQ -> footer arsir | Manifesto material word-reveal -> 3 Tahap Bangun (tirai shutter split) -> 4 Material Utama (accordion slab arsitektur) -> Rakit Daftar Material / Estimasi Belanja interaktif -> Anatomi Struktur (hotspot interaktif) -> Katalog Cepat (hover preview bundar) -> Tanya Jawab Teknis -> Footer arsir arsitektural |

---

## 2. Identitas Visual & 5 Liveliness Levers

1. **One Focal Point per Screen:** Setiap viewport punya satu pusat perhatian dominan (Hero: portal 3D terbelah + wordmark raksasa; Manifesto: teks besar yang menyala kata demi kata; Material: 1 slab terbuka penuh; Builder: daftar estimasi aktif).
2. **Hierarchical Contrast:** Kontras ukuran ekstrem antara display heading (`clamp(2.75rem, 6vw, 5.25rem)`) dengan caption teknis kecil (`0.875rem`) dan angka tabular (`IBM Plex Sans`).
3. **Whitespace as Structure:** Jarak antar-section longgar (`clamp(5rem, 11vh, 9rem)`) memisahkan bab cerita tanpa menumpuk kotak di dalam kotak (anti nested boxes).
4. **One Deliberate Accent:** Warna terakota bata bakar (`#E57249` di mode gelap, `#B5411B` di mode terang) hanya muncul pada momen keputusan utama: tombol aksi kirim/konfirmasi di *Rakit Daftar Material*, titik hotspot aktif, dan indikator status terpilih. Tidak disebar ke semua ikon, border, atau heading.
5. **Identity Motif (Diulang Konsisten):** **Belahan Portal Arsitektur (*Split Monolith Threshold*)** hadir di:
   - Gerbang 3D Three.js di Hero Section.
   - Tirai pembuka dua panel di section *Tiga Tahap Bangun*.
   - Siluet potongan bevel arsitektur pada 4 slab *Empat Material Utama*.
   - Bingkai garis hairline tipis pada blok CTA penutup.

---

## 3. Sistem Warna & Verifikasi Kontras WCAG 2.1 (R-01, R-21, R-25, R-29)

Palet dibatasi pada **2 netral arsitektural inti** (Basalt Charcoal & Warm Limestone) + **1 aksen terakota** (Kiln Terracotta). Mendukung **mode Gelap (default dramatis sesuai nuansa referensi) dan mode Terang (showroom batu kapur)** dengan mekanisme `<meta name="color-scheme" content="light dark">` + `light-dark()` + persistensi `localStorage` tanpa FOUC.

### Tabel Kontras Terverifikasi (Matematis WCAG 2.1)

| Mode | Pasangan Warna | Hex | Rasio Kontras | Standar |
|---|---|---|---|---|
| Dark | Teks Utama di Kanvas | `#F2EFE9` / `#121311` | **16.24:1** | PASS AAA |
| Dark | Teks Sekunder di Kanvas | `#B8B5AB` / `#121311` | **9.08:1** | PASS AAA |
| Dark | Teks Muted di Kanvas | `#8E8B82` / `#121311` | **5.47:1** | PASS AA |
| Dark | Teks Utama di Surface | `#F2EFE9` / `#1B1C19` | **14.92:1** | PASS AAA |
| Dark | Teks Muted di Surface | `#949188` / `#1B1C19` | **5.43:1** | PASS AA |
| Dark | Border Kontrol di Kanvas | `#63665D` / `#121311` | **3.18:1** | PASS WCAG 1.4.11 |
| Dark | Aksen Terakota di Kanvas | `#E57249` / `#121311` | **6.06:1** | PASS AA |
| Dark | Teks Gelap di Tombol Aksen | `#121311` / `#E57249` | **6.06:1** | PASS AA |
| Dark | Teks Gelap di Pill CTA | `#121311` / `#F2EFE9` | **16.24:1** | PASS AAA |
| Light | Teks Utama di Kanvas | `#171815` / `#F4F1EA` | **15.80:1** | PASS AAA |
| Light | Teks Sekunder di Kanvas | `#464841` / `#F4F1EA` | **8.22:1** | PASS AAA |
| Light | Teks Muted di Kanvas | `#5E5C54` / `#F4F1EA` | **5.94:1** | PASS AA |
| Light | Teks Utama di Surface | `#171815` / `#EAE5DB` | **14.20:1** | PASS AAA |
| Light | Teks Muted di Surface | `#57554E` / `#EAE5DB` | **5.94:1** | PASS AA |
| Light | Border Kontrol di Kanvas | `#757065` / `#F4F1EA` | **4.37:1** | PASS WCAG 1.4.11 |
| Light | Aksen Terakota di Kanvas | `#B5411B` / `#F4F1EA` | **4.98:1** | PASS AA |
| Light | Teks Putih di Tombol Aksen | `#FAF8F4` / `#B5411B` | **5.30:1** | PASS AA |
| Light | Teks Terang di Pill CTA | `#F4F1EA` / `#171815` | **15.80:1** | PASS AAA |

---

## 4. Token CSS Siap Pakai (`:root` + Theme Architecture)

Gunakan blok token ini langsung di `src/app/globals.css`. Mode tema disinkronkan melalui `<meta name="color-scheme">` sehingga kontrol bawaan browser (scrollbar, input, focus) otomatis selaras, dengan fallback `@media (forced-colors: active)` untuk aksesibilitas kontras tinggi.

```css
:root {
  color-scheme: light dark;

  /* Core Surfaces & Neutrals (Light / Dark via light-dark()) */
  --bg-canvas: light-dark(#F4F1EA, #121311);
  --bg-surface: light-dark(#EAE5DB, #1B1C19);
  --bg-surface-alt: light-dark(#DFD9CC, #242621);
  --bg-hud-glass: light-dark(rgba(244, 241, 234, 0.84), rgba(18, 19, 17, 0.80));

  /* Ink & Borders */
  --ink-primary: light-dark(#171815, #F2EFE9);
  --ink-secondary: light-dark(#464841, #B8B5AB);
  --ink-muted: light-dark(#5E5C54, #8E8B82);
  --ink-muted-surface: light-dark(#57554E, #949188);
  --border-hairline: light-dark(#CFC8B8, #2E302A);
  --border-control: light-dark(#757065, #63665D);

  /* Primary Pill & Single Deliberate Accent (Kiln Terracotta) */
  --pill-bg: light-dark(#171815, #F2EFE9);
  --pill-ink: light-dark(#F4F1EA, #121311);
  --accent: light-dark(#B5411B, #E57249);
  --accent-ink: light-dark(#FAF8F4, #121311);

  /* Hero Always-Dark Cinematic Stage (Foto + Portal 3D tetap dramatis) */
  --hero-scrim-bottom: rgba(12, 13, 11, 0.72);
  --hero-scrim-welcome: rgba(12, 13, 11, 0.48);
  --hero-wordmark: #F2EFE9;

  /* Typography */
  --font-display: var(--font-plus-jakarta), "Plus Jakarta Sans", system-ui, sans-serif;
  --font-body: var(--font-ibm-plex), "IBM Plex Sans", system-ui, sans-serif;

  /* Fluid Type Scale */
  --text-wordmark: clamp(4.5rem, 17vw, 15rem);
  --text-display: clamp(2.5rem, 5.4vw, 4.75rem);
  --text-h2: clamp(2rem, 4vw, 3.5rem);
  --text-h3: clamp(1.25rem, 2vw, 1.75rem);
  --text-lead: clamp(1.35rem, 2.5vw, 2.25rem);
  --text-body: 1rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;

  /* Structural Layout & Spacing */
  --nav-height: 56px;
  --frame-inset: clamp(6px, 0.7vw, 12px);
  --container-max: 1360px;
  --section-gap: clamp(5rem, 11vh, 9rem);

  /* Deliberate Radius Hierarchy (R-11: tidak semua pill) */
  --radius-frame: 24px;
  --radius-card: 16px;
  --radius-control: 10px;
  --radius-pill: 9999px;

  /* Elevation & Glass Dose Caps (R-10, R-12) */
  --shadow-floating: 0 18px 44px -16px rgba(0, 0, 0, 0.42);
  --blur-hud: 12px;

  /* Motion Timing */
  --ease-architectural: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 180ms;
  --dur-base: 360ms;
  --dur-slow: 650ms;
}

/* Override dari <meta name="color-scheme"> sesuai Modern Web Guidance */
:root:has(> head > meta[name="color-scheme"][content="dark"]) {
  color-scheme: dark;
}
:root:has(> head > meta[name="color-scheme"][content="light"]) {
  color-scheme: light;
}
```

---

## 5. Tipografi & Ikonografi (R-04, R-06, R-08)

- **Display Font (`Plus Jakarta Sans`, 600/700/800 via `next/font/google`):**
  - *Alasan (R-06, R-31):* Dirancang di Indonesia dengan geometri tegas dan proporsi modern, sangat kuat saat dipakai pada judul rapat (`letter-spacing: -0.045em`, `line-height: 0.96`) untuk menyamai wibawa tipografi editorial di video tanpa jatuh ke font default AI (`Inter` / `Geist` / `Space Grotesk`).
- **Body & Technical Specs (`IBM Plex Sans`, 400/500/600 via `next/font/google`):**
  - *Alasan (R-06, R-31):* Memberi kejernihan bacaan teknis dan mendukung `font-variant-numeric: tabular-nums` untuk ukuran besi, berat sak semen, volume bata, dan angka daftar estimasi.
- **Ikonografi (R-04):**
  - Tidak menggunakan `lucide-react` secara massal atau emoji dekoratif.
  - Semua ikon UI dibuat sebagai **inline `<svg>` arsitektural kustom** (`stroke-width: 1.5`, sudut siku tegas *mitered* bukan membulat) yang relevan langsung dengan konteks bangunan (matahari/bulan tema, tanda `+` silang struktur, ikon panah `↗` khusus aksi buka panel/WhatsApp, hapus item, tambah/kurang kuantitas).
- **Aturan Panah Tombol (R-08):** Panah `↗` hanya dipakai pada CTA yang berpindah konteks/membuka panel daftar belanja atau tautan eksternal, tidak dipasang di semua tombol.

---

## 6. Spesifikasi Hero 3D Scroll-Through (`Three.js` + `GSAP` + `Lenis`)

### A. Arsitektur 5-Layer Z-Stack (dalam `.hero-track { height: 380vh }`)
Container sticky (`.hero-sticky`) memakai `position: sticky; top: var(--nav-height); height: calc(100svh - var(--nav-height) - var(--frame-inset)); border-radius: var(--radius-frame); overflow: hidden;`.

1. **`z-index: 1` (Background LCP Image):** Foto arsitektur bangunan beton/kayu modern dalam cahaya pagi (elemen `<img>` langsung di HTML, `fetchpriority="high"`, tanpa `loading="lazy"`, dimensi eksplisit) yang melakukan zoom paralaks lembut (`scale: 1.0 -> 1.14`).
2. **`z-index: 2` (Monumental Wordmark):** Teks raksasa `[NAMA TOKO]` (atau placeholder singkat berkarakter sampai nama final dikonfirmasi) di belakang gerbang 3D sehingga bagian tengah huruf terpotong alami oleh kedua menara portal.
3. **`z-index: 3` (Procedural 3D Split Architectural Portal, `<canvas>` Three.js):**
   - `WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" })`, `dpr = Math.min(window.devicePixelRatio, 2)`.
   - **Geometri 3D Prosedural (Mirror Kiri & Kanan):**
     - Menara monolit berundak (`BoxGeometry`) dari beton ekspos *board-formed* dengan alur bekisting horizontal dan lubang *tie-rod* prosedural.
     - Relung tengah bermaterial **bata merah terakota tersusun** dengan pinggiran lis profil **baja H-beam gelap** (`metalness: 0.55, roughness: 0.4`).
     - Aksen detail struktur di dasar: tumpukan balok beton/bata terukur dan rangka garis baja tipis, semua dirender dari `CanvasTexture` + `bumpMap` prosedural di JS (0 file `.glb` eksternal berat).
   - Pencahayaan: `DirectionalLight` hangat dari kiri-atas + `HemisphereLight` dingin-netral agar dinding dalam celah gerbang menampilkan gradasi bayangan 3D nyata saat kamera melintas masuk.
4. **`z-index: 4` (Hero HUD & Floating Quick-Card):**
   - Kiri bawah: 2 kalimat pengantar bernada jujur tentang pasokan material struktur hingga finishing.
   - Tengah bawah: 4 kategori singkat tanpa ikon dekoratif (*Struktur & Semen*, *Besi & Baja Ringan*, *Bata & Dinding*, *Atap & Finishing*).
   - Kanan bawah: **1 kartu kaca gelap** (*glassmorphism* dibatasi hanya di elemen ini sesuai R-10) menuju *Rakit Daftar Material* dengan tombol `Susun daftar ↗`.
   - 4 crosshair `+` tipis sebagai penanda grid arsitektur.
5. **`z-index: 5` (Post-Portal Welcome Layer):** Scrim gelap halus + teks tengah **"Dari fondasi, jadi ruang."** + subteks singkat, muncul bersih setelah kamera melewati gerbang.

### B. Koreografi Progress Scroll (`p: 0.00 -> 1.00`, GSAP `ScrollTrigger` + `Lenis`)

| Fase (`p`) | Pergerakan Layer |
|---|---|
| `0.00 -> 0.22` | HUD bawah + crosshair `+` + sublabel hero memudar (`opacity: 1 -> 0`, `translateY: 0 -> 18px`). Kamera 3D mulai bergerak maju. |
| `0.14 -> 0.52` | Wordmark raksasa `[NAMA TOKO]` bergerak mulus (`translate3d` + `scale`) ke slot kiri-atas navbar sambil tetap berada di belakang portal 3D, lalu hand-off ke logo navbar saat mendarat. |
| `0.00 -> 0.78` | Kamera Three.js (`camera.position.z`) maju menembus celah di antara dua monolit beton-bata-baja (`z: 11.5 -> -1.8`), memperlihatkan perspektif dinding dalam 3D yang melesat keluar kiri/kanan viewport. Foto latar membesar perlahan (`scale: 1.0 -> 1.14`) dan menjadi lebih cerah. |
| `0.76 -> 0.94` | Portal 3D keluar sepenuhnya dari frame; scrim kontras masuk; teks **"Dari fondasi, jadi ruang."** tampil di tengah layar. |
| `0.94 -> 1.00` | Sticky hero selesai; frame bersudut bulat lepas dari pin dan bergulir naik mulus menuju Section 2. |

### C. Aksesibilitas Motion (`prefers-reduced-motion: reduce`) & Mobile
- Jika pengguna mengaktifkan `prefers-reduced-motion: reduce` (R-39 & Modern Web Guidance): Lenis nonaktif, tinggi `.hero-track` turun ke `auto` (`min-height: calc(100svh - var(--nav-height))`), kamera Three.js dirender statis pada komposisi awal yang utuh, logo tetap tampil di navbar, dan semua teks section langsung terbaca penuh (`opacity: 1`, tanpa animasi scroll wajib).
- Pada layar mobile (`< 768px`): jarak celah portal disesuaikan dengan `fov` lebih lebar agar kedua sisi monolit tetap membingkai layar tanpa horizontal overflow (R-03), dan semua kontrol menjaga minimal tap target `44x44px`.

---

## 7. Arsitektur 8 Section Halaman (RHYTHM 3, R-05, C-3)

Semua tautan navbar (`Tahap`, `Material`, `Estimasi`, `Katalog`, `Tanya Jawab`) mengarah ke `#id` section yang benar-benar ada (R-24). Tidak ada testimoni palsu, statistik karangan, logo bar "Dipercaya oleh", atau kartu fitur seragam (R-14, R-17, R-18, R-36).

1. **Top Navbar (Sticky, 56px):**
   - Kiri: slot logo `[NAMA TOKO]` (muncul setelah wordmark hero mendarat).
   - Tengah: 5 tautan anchor nyata (`Tahap`, `Material`, `Estimasi`, `Katalog`, `Bantuan`). Mobile: tombol menu aksesibel (`aria-expanded`, drawer fokus-trap, tutup dengan `Escape`).
   - Kanan: tombol pill `Daftar (0) ↗` (membuka panel/scroll ke *Rakit Daftar Material* dengan hitungan item hidup) + tombol toggle tema `Terang / Gelap`.
2. **Section 1, Hero Portal 3D (`#gerbang`):** Sticky 3D scroll-through (`380vh`) + logo morph + sambutan *"Dari fondasi, jadi ruang."*
3. **Section 2, Manifesto Material (`#manifesto`):** Split asimetris 5:7. Kiri: foto vertikal detail beton/bata terpasang. Kanan: paragraf editorial dengan **scroll-scrubbed word-by-word highlight** (`opacity: 0.25 -> 1` saat scroll) tentang konsistensi spesifikasi material, diakhiri catatan sumber & CTA `Lihat tahap bangun`.
4. **Section 3, Tiga Tahap Bangun (`#tahap`):** Layout asimetris besar-kiri + 2 kartu-kanan.
   - Panel utama kiri (`01 Struktur`): foto konstruksi dengan **efek tirai shutter arsitektural terbelah** yang terbuka kiri-kanan mengikuti scroll.
   - Kanan atas (`02 Dinding & Atap`) & kanan bawah (`03 Finishing`): kartu foto bersih + nomor tahap besar tabular + deskripsi singkat.
5. **Section 4, Empat Material Utama (`#material`):** Accordion horizontal 4 slab vertikal (di mobile menjadi accordion vertikal): **Beton & Semen**, **Bata & Hebel**, **Baja & Besi**, **Kayu & Batu Alam**.
   - Setiap strip memakai **pola tekstur arsitektural SVG prosedural** (arsir beton agregat, susunan bata, palka baja, urat kayu/batu) + ujung bawah bevel miring + tombol `+` interaktif (`aria-expanded`) yang membuka foto & catatan spesifikasi teknis lengkap.
6. **Section 5, Rakit Daftar Material / Estimasi Belanja (`#estimasi`):**
   - Pengganti *Rakit rutemu* yang 100% relevan untuk toko bangunan dan **benar-benar berfungsi (R-26, R-27)**:
   - Filter kategori proyek (Struktur, Dinding, Atap, Finishing) + input pencarian nama material yang benar-benar menyaring daftar secara langsung.
   - Tambah/kurangi kuantitas item per satuan (sak, batang, m3, dus, kaleng) -> memperbarui ringkasan daftar belanja, badge `Daftar (N)` di navbar, dan estimasi total berlabel jujur **`[ESTIMASI HARGA CONTOH, KONFIRMASI KE TOKO]`**.
   - Dilengkapi **3 state eksplisit (R-27):** *Empty state* (daftar masih kosong + tombol cepat isi paket renovasi contoh atau pilih item pertama), *Empty search state* (hasil pencarian tidak ditemukan + tombol reset filter), dan *Action feedback / error handling* (salin daftar ke clipboard atau buka draft pesan WhatsApp dengan fallback salin teks jika clipboard gagal).
7. **Section 6, Detail yang Sering Terlewat (`#detail`):**
   - Kiri: foto close-up struktur bangunan dengan **5 titik hotspot bernomor interaktif** (bukan dot dekoratif berkedip; penanda aktif menggunakan ring statis berlabel jelas).
   - Kanan: daftar 5 poin teknis (*Adukan & Rasio Air*, *Diameter Besi SNI*, *Mortar Perekat Bata*, *Waterproofing Area Basah*, *Nat & Pengisi Celah*) yang saling tersinkronisasi saat titik di foto atau judul diklik.
8. **Section 7, Katalog Cepat (`#katalog`):**
   - Baris tipografi penuh layar (5 kategori inti) dengan garis pemisah hairline; saat di-hover/fokus keyboard, muncul **preview foto bundar** (`transform: scale`) dan klik langsung melompat + memfilter *Rakit Daftar Material* ke kategori tersebut (bukan elemen mati).
9. **Section 8, Tanya Jawab Teknis (`#bantuan`), Closing Portal CTA & Footer:**
   - Accordion Q&A yang hanya memuat pertanyaan nyata pembeli toko bangunan (pengiriman armada proyek, pembelian bertahap/termin proyek, cek stok & penawaran RAB, jadwal antar).
   - Blok penutup dengan bingkai garis siluet *Split Architectural Portal* + tombol aksi langsung ke daftar belanja / kontak.
   - Footer bersih (hanya kolom tautan yang benar-benar ada) + wordmark SVG arsir diagonal `[NAMA TOKO]` + kredit foto & placeholder kontak jujur (`[ALAMAT TOKO]`, `[NO WHATSAPP]`, `[EMAIL]`).

---

## 8. Standar Web Modern & Performa (`modern-web-guidance` & R-39, R-40)

- **LCP & Gambar:** Gambar background hero adalah `<img fetchpriority="high" width="1920" height="1080" ...>` di server-rendered HTML (tanpa `loading="lazy"`). Semua gambar di bawah lipatan memakai `loading="lazy"` dan dimensi eksplisit (`width`/`height` atau `aspect-ratio`) agar CLS tetap nol.
- **Scroll Performance:** Properti animasi CSS/GSAP dibatasi pada properti compositor (`transform`, `opacity`, `clip-path`). Gunakan `content-visibility: auto` + `contain-intrinsic-size` hanya pada section panjang di bawah lipatan jika diperlukan, tidak pada hero.
- **Three.js Cleanup & INP:** Inisialisasi Three.js dijalankan setelah mount dengan `requestAnimationFrame` terintegrasi ke loop Lenis/GSAP (hanya render ulang saat scroll/resize berubah atau saat hero terlihat di viewport menggunakan `IntersectionObserver`, sehingga GPU tidak boros saat user berada di section bawah).
- **Theme FOUC Prevention:** Inline script mikro di `<head>` menyinkronkan `localStorage.getItem("color-scheme")` ke `<meta name="color-scheme">` sebelum paint pertama. Toggle tema mendukung kembali ke preferensi sistem sesuai pola 2-state modern.
- **Aksesibilitas Keyboard & Semantik (R-32, R-39):** Seluruh kontrol interaktif memakai `<button>` / `<a href>` asli, `cursor: pointer` di base layer CSS, `:focus-visible` ring kontras tinggi (minimal 3:1), navigasi penuh via `Tab` / `Enter` / `Space` / `Escape`, serta `<html lang="id">` dan urutan heading H1 -> H2 -> H3 tanpa loncatan.

---

## 9. Daftar Placeholder yang Menunggu Konfirmasi Klien (R-23, R-38)

Sebelum publikasi produksi, ganti item bertanda placeholder berikut dengan data asli dari pemilik toko:
- `[NAMA TOKO]` & logo/wordmark final.
- `[ALAMAT TOKO]`, `[JAM OPERASIONAL]`, `[NO WHATSAPP]`, `[EMAIL]`.
- Daftar harga satuan material asli (saat ini ditandai `[HARGA CONTOH]`).
- Area cakupan pengiriman armada dan syarat minimal kirim.
- Foto asli gudang/showroom/armada toko (fase awal memakai foto arsitektur & material bebas lisensi Unsplash dengan kredit jelas di footer).

---

## 10. Ringkasan Alasan Keputusan Utama (R-31 Log)

- **Warna (Basalt + Limestone + Kiln Terracotta):** Mencerminkan material asli bangunan (beton, batu kapur, bata bakar) sekaligus menjaga kontras AA/AAA di mode gelap dan terang tanpa meniru hijau Bali referensi.
- **Layout (Framed 3D Hero + Ritme Asimetris):** Membawa kemewahan editorial video referensi ke konteks arsitektur bangunan sambil menghindari grid kartu seragam dan kotak bersarang.
- **Tipografi (`Plus Jakarta Sans` + `IBM Plex Sans`):** Menggabungkan wibawa display geometris buatan Indonesia dengan keterbacaan angka tabular untuk spesifikasi material dan estimasi belanja.
- **Glassmorphism & Shadow:** Blur kaca dibatasi tepat 1 kartu HUD di hero; seluruh section lain rata (*flat*) memakai kontras permukaan dan garis hairline agar hierarki tetap tajam.
- **3D Prosedural (Three.js + CanvasTexture):** Menghadirkan perspektif nyata menembus gerbang struktur seperti video referensi tanpa memuat file `.glb` berukuran besar yang memperlambat LCP.
