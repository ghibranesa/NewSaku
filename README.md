<div align="center">
  <img src="./assets/logo.png" alt="Saku Logo" width="76" />
  <h1>Saku</h1>
  <p><strong>Atur Keuangan, Raih Impian — Personal Finance & Budget Dashboard</strong></p>
  <p>
    <img src="https://img.shields.io/badge/PWA-Offline_Ready-0f7a5f?style=flat-square&logo=pwa&logoColor=white" alt="PWA" />
    <img src="https://img.shields.io/badge/Vanilla_JS-ES6+-12a87f?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Theme-Glassmorphism-0d5c47?style=flat-square" alt="Glassmorphism" />
  </p>
</div>

**Saku** adalah aplikasi web progresif (*Progressive Web App*) berbasis *offline-first* yang dirancang sebagai ruang kendali keuangan pribadi. Seluruh kebutuhan pengelolaan finansial—mulai dari perencanaan anggaran bulanan, simulasi proyeksi impian, pengelolaan multi-dompet, hingga analisis arus kas—dirangkum dalam satu antarmuka *glassmorphism* yang ringan dan responsif di perangkat *mobile* maupun *desktop*.

---

## ✨ Fitur Utama

- 📊 **Dashboard & Ringkasan Real-Time**
  - **Total Saldo & Kesehatan Anggaran:** Pantau akumulasi saldo gabungan seluruh dompet beserta indikator status otomatis (**Sehat**, **Stabil / Pas Batas**, **Defisit / Terlampaui**).
  - **Smart Alerts & Kurs Otomatis:** Peringatan dini saat pos anggaran mendekati limit ($\ge 80\%$) atau melewati batas, pengingat *backup* data berkala, serta kurs harian **USD/IDR** otomatis.
- 🎯 **Rencana Keuangan & Proyeksi Impian**
  - **Alokasi Pos & Kunci Rencana:** Buat kategori dan pos anggaran bulanan dengan pilihan 12 ikon & warna kustom, lengkap dengan fitur **Kunci Rencana (*Lock Mode*)** agar struktur anggaran aman dari perubahan tidak sengaja.
  - **Grafik Distribusi & Simulasi Tabungan:** Visualisasi *donut chart* proporsi gaji dan estimasi waktu pencapaian target impian berdasarkan setoran rutin bulanan.
- 💳 **Multi-Dompet (22+ Preset Bank, E-Wallet & Tunai)**
  - **Stacked Card Deck Interaktif:** Tampilan kartu ATM bertumpuk dengan **22+ preset resmi** Indonesia (**Tunai**, **BCA**, **Mandiri**, **BRI**, **BNI**, **BSI**, **CIMB Niaga**, **BTN**, **Permata**, **Danamon**, **OCBC**, **Jago**, **SeaBank**, **blu**, **Jenius**, **Neobank**, **Krom**, **Bank Saqu**, **GoPay**, **OVO**, **DANA**, **ShopeePay**, **LinkAja**, **AstraPay**) serta **Dompet Custom**.
- 💸 **Pencatatan Transaksi & Catat Cepat**
  - **Multi-Tipe Transaksi:** Mendukung pencatatan **Pengeluaran**, **Pemasukan**, dan **Transfer Antar-Dompet** dengan kalkulasi saldo otomatis.
  - **Catat Cepat (1-Klik):** Isi nominal, kategori, dan pos pengeluaran secara instan dari daftar pos rencana yang sudah dibuat.
- 📈 **Analisis, Riwayat & Ekspor Laporan**
  - **Tren Pengeluaran & Rencana vs Kenyataan:** Grafik batang tren bulanan (6 bulan, 12 bulan, atau seluruh waktu) serta perbandingan anggaran terhadap realisasi tiap pos.
  - **Filter Canggih & Ekspor CSV/PDF:** Pencarian riwayat berdasarkan keterangan, kategori, tipe, atau periode bulan, dilengkapi fitur ekspor **CSV** dan cetak laporan **PDF**.
- 💾 **Offline-Ready & Privasi Penuh**
  - **100% Penyimpanan Lokal:** Data tersimpan aman di peramban menggunakan **IndexedDB** (`saku_v2_db`) dengan *fallback* `localStorage` tanpa perlu akun atau server backend, didukung fitur **Backup / Restore JSON** (termasuk migrasi otomatis dari Saku v1).

---

## 🛠️ Teknologi & API

| Kategori | Teknologi / Layanan |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Custom Properties & Glassmorphism), Vanilla JS (ES6+) |
| **Penyimpanan** | IndexedDB (`saku_v2_db`) + LocalStorage |
| **Animasi** | GSAP, ScrollTrigger, Lenis |
| **Ikon & Tipografi** | Lucide Icons (`./lucide.js`), Space Grotesk, Inter |
| **API Data** | Fawaz Ahmed Currency API (`USD/IDR` Exchange Rate) |

---

## 📁 Struktur Proyek

```text
saku/
├── index.html          # Landing page & pengenalan fitur aplikasi
├── app.html            # Struktur utama, styling CSS, dan logika aplikasi
├── style.css           # Stylesheet & animasi untuk landing page
├── manifest.json       # Konfigurasi Progressive Web App (PWA)
├── sw.js               # Service Worker untuk caching & mode offline
├── lucide.js           # Pustaka ikon Lucide lokal (offline-ready)
├── README.md           # Dokumentasi repository
└── assets/
    ├── logo.png        # Logo resmi aplikasi & ikon PWA
    └── qris.png        # QRIS dukungan developer
```

---

## 🚀 Cara Menjalankan Lokal

Karena menggunakan *Service Worker* untuk dukungan *offline*, jalankan melalui *local HTTP server*:

```bash
# 1. Masuk ke folder proyek
cd saku

# 2. Jalankan server lokal (pilih salah satu)
python -m http.server 8080
# atau
npx serve .
```
Buka `http://localhost:8080` (Landing Page) atau `http://localhost:8080/app.html` (Aplikasi Utama) melalui peramban.

---

## 📌 Ketentuan Penggunaan & Kontak

Proyek ini dibuat dan dikembangkan oleh **Ghibran Esa Anugrah**.
Jika ingin menggunakan ulang, memodifikasi, atau mengembangkan proyek ini lebih lanjut, harap **mencantumkan nama pembuat asli** atau **meminta izin terlebih dahulu** melalui salah satu kontak berikut:

<p>
  <a href="mailto:ghibranesa71576@gmail.com">
    <img src="https://img.shields.io/badge/Email-ghibranesa71576%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
  <a href="https://linkedin.com/in/ghibranesa">
    <img src="https://img.shields.io/badge/LinkedIn-Ghibran_Esa_Anugrah-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://instagram.com/ghibraines">
    <img src="https://img.shields.io/badge/Instagram-%40ghibraines-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" />
  </a>
</p>
