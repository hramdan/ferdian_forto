# Design System & Specification: Ferdian Trikusuma Portfolio (Toybox Pop / Andy's Room)

Acuan desain ini diekstrak dan diselaraskan secara langsung dari **Google Stitch MCP** (`projects/13587604829022226696` - *Toy Story Interactive Portfolio*). Dokumen ini berfungsi sebagai single source of truth (SSOT) untuk implementasi web portfolio berbasis **Next.js** dan **Tailwind CSS**.

---

## 1. Filosofi & Karakter Visual (Brand Identity)

- **Tema Utama**: *Toybox Pop / Andy's Room PR Edition*
- **Karakter**: Hangat, playful, tactile, optimis, namun tetap profesional dan kredibel untuk seorang praktisi **Public Relations & Corporate Communications**.
- **Konsep Inti**:
  - Menyulap narasi korporat yang kompleks menjadi cerita yang menyenangkan dan mudah dipahami, layaknya mainan klasik yang membawa kegembiraan abadi (*"Storytelling To Infinity & Beyond"*).
  - Menggabungkan elemen **Tactile / Skeuomorphic Modern** (jahitan denim, bayangan tegas/hard extrusion, stiker kartun berlapis, kancing fisik) dengan fondasi tipografi modern beresolusi tinggi.
  - Interaksi kanvas awan kamar Andy yang responsif (bisa diklik untuk efek letupan *pop*, dan didrag untuk digabungkan menjadi *Super Cloud ⭐*).

---

## 2. Palet Warna (Color System)

| Token Nama | Hex Code | Deskripsi & Peran Penggunaan |
| :--- | :--- | :--- |
| **Primary (Sky Blue)** | `#4AA3E0` | *Andy's Sky Blue* — Langit biru cerah, canvas background, navbar highlight, elemen udara terbuka. |
| **Primary Deep** | `#006495` | Biru laut dalam — Kontur teks utama pada latar terang, tombol secondary border. |
| **Primary Container** | `#CBE6FF` | Biru pastel lembut — Background kartu transisi dan badge status. |
| **Secondary (Cowboy Yellow)** | `#FED130` / `#FDD02F` | *Cowboy Vest Yellow* — Aksen bintang Sheriff Woody, highlight prestasi, call-to-action primer. |
| **Secondary Deep** | `#735C00` | Emas tembaga gelap — Border dan bayangan untuk elemen kuning. |
| **Tertiary (Sheriff Red / Laser Red)** | `#E52521` / `#C0000C` | *Woody Scarf & Buzz Laser Red* — Tombol kontak darurat, badge alert, indikator penting. |
| **Tertiary Light** | `#FF6D5E` | Coral oranye — Efek letupan comic bubble (*"POP!"*). |
| **Accent (Alien Lime Green)** | `#70BA37` | *Space Alien Green* — Status indikator "Open to Work", toggle aktif, kesuksesan KPI. |
| **Accent (Denim Indigo)** | `#1D4ED8` | *Woody Denim Blue* — Kartu kontras tinggi, aksen stitching jahitan benang kuning. |
| **Neutral Midnight** | `#1E293B` | *Deep Slate* — Teks judul berbobot tebal, bayangan kartun solid (*hard drop shadows*). |
| **Neutral Surface** | `#F9F9FF` | *Off-White Cloud* — Background kartu konten utama. |
| **Pure White** | `#FFFFFF` | Latar belakang kartu stiker, gelembung awan kanvas, dan teks kontras. |

---

## 3. Tipografi (Typography Hierarchy)

Menggunakan kombinasi Google Fonts yang dioptimalkan via `next/font`:

1. **Display & Headline Font**: `Bricolage Grotesque`
   - *Karakter*: Tebal, geometris, quirky, animasi siluet playful mirip logo kemasan mainan kolektor.
   - *Weights*: `700` (Bold), `800` (Extra Bold).
   - *Penerapan*: Heading halaman (`h1`, `h2`, `h3`), judul section, comic text badges.
2. **Body & UI Font**: `Plus Jakarta Sans`
   - *Karakter*: Terbuka, modern, ramah, dan sangat nyaman dibaca untuk paragraf narasi PR dan deskripsi proyek.
   - *Weights*: `400` (Regular), `500` (Medium), `700` (Bold).
   - *Penerapan*: Paragraf, detail pengalaman kerja, metadata, form label.
3. **Monospace / Badge Font**: `Space Grotesk` / `JetBrains Mono`
   - *Penerapan*: Metrik angka performa (+60%, GPA 3.79, 100+ Network Alliances), stempel sertifikasi.

### Skala Ukuran
- `headline-xl`: `48px` / Line Height `54px` (Desktop) | `34px` (Mobile)
- `headline-lg`: `36px` / Line Height `44px` (Desktop) | `26px` (Mobile)
- `headline-md`: `24px` / Line Height `30px`
- `headline-sm`: `20px` / Line Height `26px`
- `body-lg`: `18px` / Line Height `28px`
- `body-md`: `16px` / Line Height `24px`
- `body-sm`: `14px` / Line Height `20px`
- `label-md`: `12px` / Line Height `16px`, Letter Spacing `0.05em`

---

## 4. Elevasi, Bentuk & Shadow (Tactile UI & Eat OffLimits Brutalist Tokens)

Menggabungkan konsep **Andy's Room Toybox** dengan **Eat OffLimits Neo-Brutalist Cereal Box Design**:

- **Hard Brutalist Drop Shadow**:
  - Tombol Standar: `box-shadow: 4px 4px 0px #000000`
  - Tombol Ditekan (Active State): `transform: translateY(3px); box-shadow: 1px 1px 0px #000000`
  - Kartu Standar: `box-shadow: 6px 6px 0px #000000`, saat di-hover membal menjadi `9px 9px 0px #000000`.
- **Border**: `2.5px` hingga `3px solid #000000` pekat di seluruh kartu dan lencana.
- **OffLimits Cereal Badge System**:
  1. **Starburst Jagged Badges**: Lencana bintang bergerigi 16-sudut (`polygon/SVG`) warna cerah kontras tinggi (`#FED130`, `#84CC16`, `#E52521`, `#4AA3E0`) dengan bayangan brutalist tebal. Digunakan untuk sorotan utama (*Telkom Group, Whoosh 350 KM/H, +60% Surge, GPA 3.79, BNSP Licensed*).
  2. **Die-Cut Slanted Stickers**: Badge kapsul melengkung dengan aksen selotip transparan (*scotch tape*) dan kemiringan asimetris (`-rotate-3` hingga `rotate-6`).
  3. **Cereal Nutrition Facts & Barcode Stamps**: Panel nutrisi humas (*"PR Serving Facts"*) dan barcode kemasan mainan/sereal di setiap sudut bawah kartu.

---

## 5. Struktur Konten & Komponen Web Portfolio

### 5.1. Global Header & Navigation
- **Branding**: Logo bergaya badge Sheriff *"FERDIAN'S TOYBOX / PORTFOLIO"* dengan ikon bintang emas.
- **Nav Items**: About Me, Experience, Projects, Certifications, Awards, Skills, Contact.
- **Action CTA**: Tombol berbayang tebal *"Reach Out!"* dengan ikon roket Buzz Lightyear.
- **Floating Banner Info**: Indikator interaktif kanvas awan kamar Andy (*"✨ Tap clouds to POP puffs! Drag two clouds to fuse into a SUPER-CLOUD ⭐"*).

### 5.2. Hero Section
- **Status Chip**: *"PR & Corporate Communication Specialist • Available for Strategic Roles"*.
- **Foto Profil (3D Action Figure Toy Packaging Hero Card - `src/components/herocard.tsx`)**: Kemasan blister pack mainan 3D interaktif kolektor (*Hero Series 01*). Memiliki efek 3D tilt mengikuti kursor mouse/touch (`rotateX`, `rotateY`, dan pantulan kilau dinamis `var(--gx)`, `var(--gy)`), tab gantung kemasan berlubang, tombol interaktif *"TRY-ME! CLICK TO POP-OUT!"* yang membuat figur foto melompat maju (*3D pop-out spring bounce*), tray 3D berlantai miring, plate nama *"LAUNCH READY • PR & CORP COMMS / FERDIAN TRIKUSUMA"*, segel medali merah PRO, dan barcode sereal/mainan. Dilengkapi lencana Starburst *PR PRO NEW 2026*.
- **Title Utama**: *"Hi, I'm Ferdian Trikusuma"*
- **Sub-judul**: Menjelaskan keahlian PR korporat, stakeholder engagement, dan narasi berdampak dengan pendekatan storytelling hangat layaknya Toy Story.
- **Stat Badges**:
  - `2+ YRS` PR Experience
  - `GPA 3.79` Universitas Brawijaya (Business Administration)
  - `100+` Media & Institutional Alliances
  - `+60%` Engagement Surge
  - `25+` Business Plan & Innovation Awards
- **Companion Audio / Dialogue Box (Woody & Buzz)**:
  - Tombol *"Pull PR String!"* (Woody) dan *"Space Ranger Comms!"* (Buzz) yang memicu dialog quote suara unik dan bubble komik animasi.

### 5.3. Interactive Andy's Room Canvas & Multi-Layer Background Engine
- **Multi-Layer Parallax Scroll Depth**:
  - *Layer 0 (Background / Deep Sky)*: 6 awan berukuran kecil (skala 0.42–0.62), opacity 55–70%, melayang pelan dengan faktor paralaks lambat (0.18x).
  - *Layer 1 (Midground / Andy Room)*: 6 awan ukuran sedang khas wallpaper Andy (skala 0.72–0.97), opacity 88–96%, faktor paralaks 0.45x.
  - *Layer 2 (Foreground / Tactile Plane)*: 4 awan besar berbayangan pekat di depan (skala 1.05–1.40), bergerak lincah dengan faktor paralaks 0.85x.
- **Scroll Velocity Wind Burst**: Kecepatan scroll user memicu hembusan angin dinamis (*wind push*), menyebabkan awan berakselerasi ke samping dan meregang secara elastis (*squash & stretch response*).
- **Mouse Air Current Wave**: Kursor menghasilkan medan angin halus (*wind wave* radius 140px) yang membuat awan bergeser dan bergoyang saat dilewati mouse.
- **Dynamic Sky Gradient Transition**:
  - Bagian atas (Hero): Siang hari cerah khas Andy's room (`#389DE6` ke `#58B2F0`).
  - Bagian tengah (Career & Skills): *Golden Toybox Hour* hangat.
  - Bagian bawah (Pizza Planet Arcade): Langit malam luar angkasa pekat (`#1E1B4B` ke `#4338CA`) dengan 45 bintang neon berkelap-kelip lembut.
- **Buzz Lightyear Jetpack Flier (`facts-about-buzz-lightyear-share-removebg-preview.png`)**: Buzz Lightyear terbang melintasi kanvas langit secara dinamis dilengkapi dual rocket fire exhaust (api berlapis oranye-merah menyala dan inti plasma putih-kuning), partikel percikan api (*flame spark particles*), asap kartun, lampu navigasi LED di ujung sayap (hijau kiri, merah kanan), serta fitur interaktif: klik Buzz saat melintas untuk memicu *Hyper-Speed Booster Burst* dan comic quote badge *"TO INFINITY! 🚀"*.
- **Interaksi Sentuh & Suara**:
  1. *Click/Tap to Pop*: Awan meletus mengeluarkan partikel asap kartun dan comic badges (*POP!*, *Puff!*, *Woosh!*).
  2. *Drag & Drop Fusion*: Menyeret 2 awan hingga bertabrakan menggabungkannya menjadi **SUPER CLOUD ⭐** dengan lencana emas Sheriff Woody dan suara denting kemenangan.
  3. *Sound Toggle*: Tombol kontrol suara efek di pojok kiri bawah.

### 5.4. Marquee Running Ticker
- Dua baris teks berjalan tak terbatas (*infinite marquee*) dengan topeng gradien tepi (*marquee-mask*):
  - *Track 1 (Kiri)*: Crisis Management • Media Relations • Corporate Protocol • Press Releases • Executive Ghostwriting.
  - *Track 2 (Kanan)*: Public Sentiment Analysis • CSR & Sustainability Reporting • High-Speed Rail Communications • Internal Engagement.

### 5.5. Work Experience & Impact (5 Real Corporate Tracks from Google Doc)
Kartu pengalaman kerja didesain menyerupai kemasan kolektor mainan dan tiket Whoosh Express:
1. **PT Infomedia Nusantara (Telkom Group)** — *Corporate Communication (Sep 2026 - Present)*:
   - Protokol Board of Directors (BOD) & dokumentasi acara resmi korporat.
   - Manajemen konten dan branding internal akun Instagram `@livinginfomedia`.
   - Daily media monitoring dan kurasi warta internal.
2. **PT Kusut Jadi Runtut (Runtut Media)** — *Strategic Public Relations (Mar 2026 - Jul 2026)*:
   - Lonjakan interaksi IG +60%.
   - Jaringan kemitraan 100+ media, agensi, dan hub komunitas di 120 kota & 15 provinsi.
   - Distribusi dan kurasi 300+ artikel komunitas berskala nasional.
3. **PT Kereta Cepat Indonesia China (KCIC Whoosh)** — *Corporate Communication Intern (Sep 2025 - Des 2025)*:
   - Pemantauan media berkecepatan tinggi, analisis sentimen publik Whoosh, dan mitigasi krisis reputasi.
   - Fotografer protokol delegasi kementerian dan VIP pemerintah di stasiun Halim & Tegalluar.
4. **Universitas Brawijaya** — *Public Relations Intern (Mar 2025 - Mar 2026)*:
   - Penulisan 100+ artikel berita resmi universitas dan liputan pers.
   - Delegasi resmi CNN Indonesia Awards 2026.
   - Fotografer dokumentasi acara rektorat dan protokoler universitas.
5. **PT Startoops Edupreneur Indonesia** — *Public Relations & Partnership Lead (Aug 2023 - Mar 2025)*:
   - Kemitraan strategis dengan 100+ komunitas dan universitas nasional.
   - Perekrutan 1,050+ pendaftar Internship Batch 4.
   - Fasilitator program Beasiswa Indonesia Maju (BIM) Batch 3 Kemendikbudristek RI.

### 5.6. Leadership & Community Empowerment (Google Doc Alignment)
- **Komunitas Narasi Jawa Timur (Narasi TV / Najwa Shihab)** — *Leader (May 2023 - Dec 2025)*:
  - Memimpin 50+ kreator konten (UGC Lead) dan Community Hub Malang (85+ komunitas).
  - Flagship events: Generasi Happy Hutchison 3 x Narasi (2023), Generasi Campus Grab x Narasi Malang (2024) & Surabaya (2025), Belajaraya (2026).
- **UKM Mahasiswa Wirausaha Universitas Brawijaya** — *Project Officer - Networking Department (Jan 2024 - Des 2024)*:
  - Menjembatani 50+ investor modal ventura dan 30+ inkubator bisnis terkemuka.
- **Brawijaya Entrepreneur Festival 2024** — *Vice Project Officer Funding (2024)*:
  - Memimpin strategi penghimpunan dana sponsorship hingga melampaui IDR 90M+ dan 32+ brand komersial partner.

### 5.7. Research & CSR Publications (4 Official Works)
1. **Implementation of PT Wiramuda Karyausaha Indonesia's CSR Program 'Starpreneur EduSchool'** (2025).
2. **Sagantara: An RPG-Based Learning Medium for Indonesian History** (2024).
3. **Doomscrolling and Digital Social Interaction: Exploring Gen Z's e-WOM on Instagram @folkative** (2025).
4. **Evaluation of PT Duta Merpati Indonesia's CSR Program Using Creating Shared Value (CSV) Framework** (2025).

### 5.8. Certifications & Sheriff Medals (3 Verified Licenses)
1. **Certified BNSP Digital Marketing** — LSP DIKTEKINDO / BNSP (2024).
2. **Microsoft Office Desktop Application** — Microsoft Learning Partner (2023).
3. **AI Ignition Training** — Google.org & Asian Development Bank (ADB) (2024).

### 5.9. Awards & Hall of Fame (7 Accolades from Google Doc)
1. **Top 10 The Most Outstanding Student LLDikti VII (East Java) Diploma** (2025).
2. **The Most Outstanding Student (Mawapres) Diploma Program Universitas Brawijaya** (Juara 1, 2025).
3. **Top 5 Finalist OLIVIA National Level (FPTVI)** (2024).
4. **25+ Business Plan & Innovation Competition Awards** (National & International).
5. **IDR 75M+ Grant & Venture Funding Secured**.
6. **Invited Jury & Adjudicator in 10+ Regional & National Competitions**.
7. **Keynote & Guest Speaker in 15+ Public Seminars, Campus Forums & Workshops**.

### 5.9. Sheriff Woody Interactive Toy Companion
- **Aset Karakter**: Vektor resolusi tinggi Sheriff Woody lengkap dengan topi koboi, kemeja kotak-kotak kuning-merah, rompi kulit sapi, lencana bintang emas, dan cincin tali suara di punggung.
- **Mekanisme Pull-String**:
  - Cincin tali suara dapat ditarik (*pull voice string*) dengan animasi recoil elastis.
  - Memicu audio petikan senar gitar western via Web Audio API.
  - Memunculkan balon teks dialog quote PR dari Woody (*"Reach for the corporate sky! You've got a friend in PR!"*, dll.) disertai ledakan partikel bintang (*canvas-confetti*).

### 5.10. Andy's Skill Toy Blocks (3-Track Looping Marquee)
- **Animasi Looping 3 Jalur (*Infinite Conveyor Belt*)**:
  - **Jalur 1 (Kanan ke Kiri - Cepat)**: *Strategy & Crisis Leadership* (Crisis Management, Corporate Protocol, Strategic Storytelling, Brand Reputation, Issue Mitigation, Executive Leadership).
  - **Jalur 2 (Kiri ke Kanan - Sedang)**: *Corporate Execution & Editorial* (Press Releases, Executive Ghostwriting, Event & MICE Planning, Visual Editorial, Internal Comms, Digital Copywriting).
  - **Jalur 3 (Kanan ke Kiri - Halus)**: *Media Relations & Sentiment Intel* (Media Relations, Digital Campaign, Sentiment Analytics, Journalist Network, Whoosh Rail Comms, Public Transparency).
- **Interaksi**:
  - `marquee-container:hover` menjeda animasi (*pause on hover*) sehingga pengunjung dapat memeriksa detail balok.
  - Balok mainan 3D alfabet kayu berhias stiker mini bertema Eat OffLimits (*"★ VERIFIED SKILL"*).

### 5.11. Contact Section (Pizza Planet Claw Machine)
- Desain arcade retro Pizza Planet dengan tombol bertuliskan *"Launch Communication Rocket!"*.
- Form pesan interaktif (Nama, Email, Keperluan Kerjasama/Media Inquiry, Pesan).
- Link sosial media: LinkedIn, WhatsApp, Email, Instagram.

### 5.12. Footer
- Badge penutup bertema kotak mainan tersusun rapi: *"All toys safely packed. Handcrafted with playful wonder. © 2025-2026 Ferdian Trikusuma"*.

---

## 6. Rencana Arsitektur Next.js & Struktur Folder

```
ferdian_porto/
├── public/
│   ├── evidence/                    # Berkas fisik & lampiran asli portofolio
│   │   ├── infomedia/               # Dokumen PDF & foto I-Magz PT Infomedia
│   │   ├── kcic/                    # Sertifikat & foto dokumentasi KCIC Whoosh
│   │   └── humas-ub/                # Foto liputan pers & doorstop Humas UB
│   ├── images/
│   │   ├── headshot.png             # Foto profil Ferdian Trikusuma dari Stitch
│   │   └── full_design.png          # Arsip screenshot Stitch
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout dengan font Bricolage & Plus Jakarta
│   │   ├── page.tsx                 # Halaman utama single-page portfolio
│   │   └── globals.css              # Custom styling, marquee, dan utilities
│   ├── components/
│   │   ├── Navbar.tsx               # Top nav dengan branding badge & menu link
│   │   ├── AndyCloudsCanvas.tsx     # Engine interaktif kanvas 12-15 awan
│   │   ├── Hero.tsx                 # Header profil, badge, dan Woody/Buzz audio dialog
│   │   ├── herocard.tsx             # 3D Action Figure Blister Card kolektor
│   │   ├── MarqueeTicker.tsx        # Infinite marquee running text
│   │   ├── ExperienceSection.tsx    # Kartu pengalaman karir dengan 60 FPS Split Accordion & Modal Viewer
│   │   ├── LeadershipSection.tsx    # Kegiatan komunitas & organisasi
│   │   ├── PublicationSection.tsx   # Riset PR & publikasi CSR
│   │   ├── CertificationSection.tsx # Medali Sheriff & sertifikat BNSP
│   │   ├── AwardsSection.tsx        # Bento Grid 7 Kartu Penghargaan & Sheriff Medals
│   │   ├── SkillToyBlocks.tsx       # Balok mainan alfabet Andy 3D
│   │   ├── ContactSection.tsx       # Pizza Planet arcade contact form
│   │   └── Footer.tsx               # Footer penutup Toybox
│   └── data/
│       └── portfolioData.ts         # Sumber data terstruktur (bio, karir, skill, attachments)
├── design.md                        # Spesifikasi desain SSOT
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

---

## 7. Spesifikasi Animasi & Motion Engine 60 FPS (Framer Motion & GPU Compositing)

Untuk memastikan seluruh interaksi dan animasi berjalan dengan kelembutan setara aplikasi profesional (*butter-smooth*) dan terkunci pada **60 FPS** (serta mendukung layar ProMotion 120 FPS) tanpa ada frame drop atau stutter (*patah-patah*), sistem animasi portfolio mengadopsi standar komposit perangkat keras GPU berbasis **Framer Motion**:

### 7.1. Prinsip Efisiensi Rendering & Zero-Reflow (FLIP Technique)
- **Frame Budget Target**: `16.67ms` per frame (60 FPS) / `8.33ms` per frame (120 FPS).
- **Composite-Only Layering**:
  - Mengabaikan manipulasi reflow CSS murni (`width`, `height`, `margin`, `top`, `left`) yang memaksa browser menjalankan *Layout recalculation* dan *Paint repaint* berulang pada CPU thread.
  - Menggunakan teknik **FLIP (*First, Last, Invert, Play*)** bawaan Framer Motion (`<motion.div layout>`) yang memetakan perubahan posisi elemen langsung ke matriks subpixel GPU melalui `transform: translate3d(...) scale(...)`.
  - Mengaktifkan `will-change: transform` pada kartu bergerak agar browser mengalokasikan layer komposit khusus (*dedicated composite backing layer*).

### 7.2. Token Parameter Fisika (Spring Physics & Easing Constants)

| Token Nama | Tipe | Konfigurasi | Deskripsi & Peran Penggunaan |
| :--- | :--- | :--- | :--- |
| `SPRING_LAYOUT` | Spring | `stiffness: 280, damping: 28, mass: 0.9` | **Split-Accordion Expansion**: Memberikan hentakan elastis organik khas mainan Toybox saat kartu melebar ke samping dan kartu lawan menyusut menjadi pilar vertikal. |
| `SPRING_MODAL` | Spring | `stiffness: 340, damping: 26, mass: 0.8` | **Pop-Up Dossier Lightbox**: Letupan kartu modal yang responsif, cepat, dan presisi saat berkas PDF/foto dibuka. |
| `EASE_CONTENT` | Cubic-Bezier | `[0.16, 1, 0.3, 1]` | **Smooth Deceleration**: Transisi fade-in dan slide-up teks deskripsi, highlights, dan stiker kategori. |
| `EASE_MICRO` | Spring | `whileHover: scale(1.025), whileTap: scale(0.98)` | **Tactile Feedback**: Respon mikro saat kursor melewati atau menekan kartu berkas dan lencana starburst. |

### 7.3. Koreografi Interaksi Work Experience (Split-Accordion Asimetris)
1. **Keadaan Normal (50% - 50%)**:
   - Kedua kartu dalam satu baris berdampingan secara seimbang dengan layout flex terdistribusi.
2. **Keadaan Aktif (86% - 14% Asymmetric Morph)**:
   - **Kartu Terpilih (Kiri/Kanan)**: Bergeser dan melebar hingga `86%` lebar layar dengan animasi layout GPU subpixel. Membuka sub-kolom kiri (Executive Summary) dan sub-kolom kanan (*Official Evidence Dossier*).
   - **Kartu Sebelahnya (Collapsed Pillar)**: Menyusut menjadi pilar vertikal ramping `14%` dengan nomor indeks, nama instansi vertikal (`writing-mode: vertical-rl rotate-180`), serta tombol *"EXPAND"*. Mengklik pilar ramping ini langsung mengalihkan transisi secara instan tanpa glitch.
3. **Staggered Evidence Assets Entry**:
   - Berkas kartu PDF dan galeri gambar di dalam Evidence Dossier muncul berurutan dengan jeda (*stagger delay*) `0.05s` per kartu untuk efek visual yang terarah dan rapi.

### 7.4. Arsitektur Modal PDF Viewer & Lightbox (View-Only Mode)
- **Backdrop Overlay**: Memanfaatkan `<AnimatePresence>` dengan transisi `opacity: 0 -> 1` (200ms) dan filter `backdrop-blur-sm` berbasis akselerasi perangkat keras.
- **Embedded PDF Iframe**: Diberikan parameter `#toolbar=0&navpanes=0` untuk mengunci antarmuka browser bawaan dan meniadakan tombol download langsung, mewujudkan kepatuhan *View-Only Mode* arsip korporat.
- **Audio Synchronization (Frame 0)**:
  - Efek suara sapuan kertas (*paper slide*) dan denting lencana (*chime*) dipicu sinkron pada tick frame ke-0 interaksi via Web Audio API, menghasilkan sensasi taktil nyata tanpa latensi.

---

*Dokumen ini merupakan Single Source of Truth (SSOT) resmi untuk seluruh implementasi visual, arsitektur kode, dan motion physics 60 FPS pada website portfolio Ferdian Trikusuma.*
