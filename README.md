<div align="center">
  <img src="assets/logo.png" alt="Logo Saku" width="110" height="110" />
  <h1>Saku — Atur Keuangan, Raih Impian</h1>
  <p>
    <strong>Aplikasi pencatat keuangan pribadi, multi-dompet, dan perencana anggaran berbasis web dengan dukungan <em>Offline-First PWA</em>.</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Version-2.2-0f7a5f?style=for-the-badge" alt="Version 2.2" />
    <img src="https://img.shields.io/badge/PWA-Offline%20Ready-0d5c47?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA Ready" />
    <img src="https://img.shields.io/badge/Storage-IndexedDB%20%2B%20LocalStorage-12a87f?style=for-the-badge" alt="Offline Storage" />
    <img src="https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-10b981?style=for-the-badge" alt="Tech Stack" />
    <img src="https://img.shields.io/badge/Zero%20Backend-100%25%20Privasi-059669?style=for-the-badge" alt="100% Privacy" />
  </p>
</div>

---

## Tentang Saku

**Saku** adalah aplikasi web keuangan pribadi (*Personal Finance Manager*) yang dirancang ringan, responsif (mendukung tampilan *mobile floating pill navigation* maupun *desktop multi-column sidebar*), dan berjalan sepenuhnya di browser tanpa perlu registrasi akun atau server backend. Seluruh data keuangan tersimpan secara lokal di perangkat pengguna menggunakan **IndexedDB** (`saku_v2_db`) dengan *fallback* `localStorage`, sehingga privasi terjaga 100% dan tetap dapat digunakan meskipun tanpa koneksi internet.

---

## Fitur Utama

### 1. Dashboard & Ringkasan Real-Time
- **Total Saldo Gabungan:** Pantau akumulasi saldo dari seluruh dompet dalam satu tampilan kartu utama.
- **Kesehatan Anggaran:** Indikator status otomatis (**Sehat**, **Stabil / Pas Batas**, **Defisit / Terlampaui**) beserta persentase realisasi anggaran bulan berjalan.
- **Smart Alerts:** Peringatan proaktif apabila ada pos anggaran yang mendekati limit ($\ge 80\%$), melewati batas, maupun pengingat *backup* data berkala jika belum mencadangkan selama $\ge 14$ hari.
- **Jam WIB & Kurs USD/IDR Otomatis:** Menampilkan waktu lokal WIB secara *real-time* serta nilai tukar harian saat perangkat terhubung ke internet.

### 2. Rencana Keuangan & Proyeksi Impian
- **Alokasi Pos Anggaran:** Buat kategori dan pos pengeluaran bulanan lengkap dengan pilihan 12 ikon & warna kustom.
- **Kunci Rencana (*Lock Mode*):** Lindungi struktur anggaran agar aman dari perubahan yang tidak disengaja.
- **Grafik Distribusi & Proyeksi Tabungan:** Visualisasi *donut chart* proporsi gaji dan simulasi pencapaian target impian (lengkap dengan estimasi bulan tercapai) berdasarkan setoran rutin bulanan.

### 3. Multi-Dompet (22+ Preset Bank, E-Wallet & Tunai)
- Tampilan kartu ATM bertumpuk (*stacked card deck*) yang interaktif.
- Dilengkapi **22+ preset resmi** Indonesia: **Tunai**, **BCA**, **Mandiri**, **BRI**, **BNI**, **BSI**, **CIMB Niaga**, **BTN**, **Permata**, **Danamon**, **OCBC**, **Jago**, **SeaBank**, **blu**, **Jenius**, **Neobank**, **Krom**, **Bank Saqu**, **GoPay**, **OVO**, **DANA**, **ShopeePay**, **LinkAja**, **AstraPay**, serta opsi **Dompet Custom**.
- Validasi penghapusan dompet agar riwayat transaksi tetap konsisten.

### 4. Pencatatan Transaksi Lengkap
- Mendukung **Pengeluaran**, **Pemasukan**, dan **Transfer Antar-Dompet**.
- **Catat Cepat (1-Klik):** Isi nominal, kategori, dan pos pengeluaran secara instan dari daftar pos anggaran.
- Dukungan edit dan hapus transaksi dengan kalkulasi ulang saldo dompet secara otomatis.

### 5. Analisis, Riwayat & Ekspor Laporan
- **Grafik Tren Pengeluaran:** Pantau tren pengeluaran 6 bulan, 12 bulan, atau seluruh waktu lengkap dengan filter kategori serta statistik bulan ini, rata-rata, dan puncak pengeluaran.
- **Rencana vs Kenyataan:** Perbandingan antara anggaran yang direncanakan dan realisasi pengeluaran tiap pos (status *Aman*, *Limit*, atau *Terlampaui*).
- **Pencarian & Filter Canggih:** Cari transaksi berdasarkan keterangan, kategori, pos, tipe transaksi, periode bulan, atau mode **Semua Waktu**.
- **Ekspor Data:** Unduh riwayat transaksi ke format **CSV** atau cetak laporan ke **PDF** melalui fitur *Print* browser.

### 6. Keamanan Data, Kustomisasi & PWA
- **Mode Terang & Gelap (*Light / Dark Theme*):** Nyaman digunakan kapan saja.
- **Kustomisasi Profil:** Ubah nama panggilan dan foto profil langsung dari menu Setelan.
- **Backup & Restore JSON:** Ekspor seluruh data beserta ringkasan metadata ke file `.json` dan pulihkan kapan saja (mendukung **migrasi otomatis** dari file backup maupun database lokal Saku v1 lama).
- **Installable PWA:** Dapat dipasang ke layar utama (*Home Screen* / *Desktop*) layaknya aplikasi native dan berjalan lancar saat *offline*.

---

## Struktur Proyek

```text
saku/
├── index.html          # Landing page & pengenalan fitur aplikasi
├── app.html            # Aplikasi utama (UI Glassmorphism, Multi-Layout & Engine JS)
├── style.css           # Stylesheet & animasi untuk landing page
├── manifest.json       # Konfigurasi metadata Progressive Web App (PWA)
├── sw.js               # Service Worker untuk caching aset & dukungan offline
├── lucide.js           # Library ikon Lucide (bundel lokal offline)
├── README.md           # Dokumentasi repository
└── assets/
    ├── logo.png        # Logo resmi aplikasi & ikon PWA
    └── qris.png        # QRIS dukungan developer
```

---

## Teknologi yang Digunakan

| Lapisan | Teknologi |
| :--- | :--- |
| **Frontend Core** | HTML5, CSS3 (Custom Properties, Glassmorphism, Responsive Grid), Vanilla JavaScript (ES6+) |
| **Penyimpanan Lokal** | IndexedDB (`saku_v2_db`) dengan fallback `localStorage` |
| **PWA & Offline** | Web App Manifest (`manifest.json`) & Service Worker (`sw.js`) |
| **Ikon & Tipografi** | Lucide Icons (`lucide.js`), Space Grotesk & Inter |
| **Animasi (Progressive)** | Lenis Smooth Scroll & GSAP + ScrollTrigger |

---

## Cara Menjalankan di Lokal

Karena **Service Worker** membutuhkan konteks aman (`http://localhost` atau `https://`), jalankan proyek menggunakan server lokal alih-alih membuka file langsung lewat `file://`:

```bash
# Masuk ke direktori proyek
cd saku

# Jalankan menggunakan Python HTTP Server
python -m http.server 8080
```

Kemudian buka di browser:
- **Landing Page:** `http://localhost:8080/`
- **Aplikasi Utama:** `http://localhost:8080/app.html`

---

## Panduan Deployment

Aplikasi ini bersifat statis (*static web app*) tanpa proses *build*, sehingga dapat langsung di-deploy ke layanan hosting gratis maupun berbayar:

### GitHub Pages
1. *Push* seluruh file di dalam folder `saku` ke repository GitHub.
2. Buka menu **Settings** $\rightarrow$ **Pages**.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Akses aplikasi melalui URL HTTPS GitHub Pages kamu.

### Vercel / Netlify / Cloudflare Pages
1. Hubungkan repository GitHub ke dashboard platform pilihanmu.
2. Biarkan kolom *Build Command* kosong dan arahkan *Output / Root Directory* ke folder utama (`/`).
3. Klik **Deploy**.

---

## Developer

Dikembangkan oleh **Ghibran Esa Anugrah**.

- **Email:** [Ghibranesa71576@gmail.com](mailto:Ghibranesa71576@gmail.com)
- **Instagram:** [@ghibraines](https://instagram.com/ghibraines)
- **WhatsApp:** [Hubungi Developer](https://wa.me/6285647353584)

<p align="center">
  <sub>Dibuat untuk membantu perencanaan keuangan pribadi yang lebih terarah dan mandiri.</sub>
</p>
