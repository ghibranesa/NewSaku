<div align="center">
  <img src="./assets/logo.png" alt="Saku Logo" width="76" />
  <h1>Saku</h1>
  <p><strong>Atur Keuangan, Raih Impian. Personal Finance & Budget Dashboard</strong></p>
  <p>
    <img src="https://img.shields.io/badge/PWA-Offline_Ready-0f7a5f?style=flat-square&logo=pwa&logoColor=white" alt="PWA" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Theme-Glassmorphism-0d5c47?style=flat-square" alt="Glassmorphism" />
  </p>
</div>

**Saku** adalah aplikasi web progresif (*Progressive Web App*) berbasis *offline-first* yang berfungsi sebagai ruang kendali keuangan pribadi. Aplikasi ini menyatukan perencanaan anggaran bulanan, simulasi target tabungan, pengelolaan multi-dompet, dan analisis arus kas dalam satu antarmuka *glassmorphism* yang ringan serta responsif di perangkat seluler maupun desktop.

---

## Fitur Utama

### Dashboard dan Ringkasan Real-Time
* **Total Saldo dan Kesehatan Anggaran:** Memantau akumulasi saldo dari seluruh dompet beserta indikator status otomatis (**Sehat**, **Stabil / Pas Batas**, atau **Defisit / Terlampaui**).
* **Peringatan Dini dan Kurs Otomatis:** Memberikan notifikasi saat pos anggaran mendekati limit ($\ge 80\%$) atau melewati batas, pengingat pencadangan data berkala, serta informasi kurs harian **USD/IDR** secara otomatis.

### Rencana Keuangan dan Simulasi Target
* **Alokasi Pos dan Kunci Rencana:** Membuat kategori serta pos anggaran bulanan dengan pilihan 12 ikon dan warna kustom. Dilengkapi fitur **Kunci Rencana (*Lock Mode*)** untuk mencegah perubahan struktur anggaran secara tidak sengaja.
* **Grafik Distribusi dan Simulasi Tabungan:** Menampilkan visualisasi *donut chart* untuk proporsi alokasi dana serta menghitung estimasi waktu pencapaian target berdasarkan setoran rutin bulanan.

### Multi-Dompet (22+ Preset Bank, E-Wallet, dan Tunai)
* **Stacked Card Deck Interaktif:** Antarmuka kartu bertumpuk yang mendukung **22+ preset resmi** di Indonesia (**Tunai**, **BCA**, **Mandiri**, **BRI**, **BNI**, **BSI**, **CIMB Niaga**, **BTN**, **Permata**, **Danamon**, **OCBC**, **Jago**, **SeaBank**, **blu**, **Jenius**, **Neobank**, **Krom**, **Bank Saqu**, **GoPay**, **OVO**, **DANA**, **ShopeePay**, **LinkAja**, dan **AstraPay**) serta opsi **Dompet Custom**.

### Pencatatan Transaksi dan Catat Cepat
* **Multi-Tipe Transaksi:** Mendukung pencatatan **Pengeluaran**, **Pemasukan**, dan **Transfer Antar-Dompet** dengan kalkulasi saldo secara otomatis.
* **Catat Cepat (1-Klik):** Mengisi nominal, kategori, dan pos pengeluaran secara instan berdasarkan daftar pos rencana yang telah dibuat.

### Analisis, Riwayat, dan Ekspor Laporan
* **Tren Pengeluaran dan Rencana vs Realisasi:** Grafik batang untuk memantau tren bulanan (6 bulan, 12 bulan, atau seluruh waktu) serta membandingkan anggaran terhadap realisasi pada tiap pos.
* **Filter Lanjutan dan Ekspor CSV/PDF:** Fitur pencarian riwayat berdasarkan keterangan, kategori, tipe transaksi, atau periode bulan, dilengkapi dukungan ekspor **CSV** dan cetak laporan **PDF**.

### Offline-Ready dan Privasi Penuh
* **100% Penyimpanan Lokal:** Seluruh data disimpan langsung di peramban menggunakan **IndexedDB** (`saku_v2_db`) dengan cadangan `localStorage` tanpa memerlukan akun maupun server backend. Aplikasi juga mendukung fitur **Backup / Restore JSON**, termasuk migrasi data otomatis dari Saku v1.

---

## Teknologi dan API

| Kategori | Teknologi / Layanan |
| :--- | :--- |
| **Frontend** | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black) |
| **Penyimpanan Lokal** | ![IndexedDB](https://img.shields.io/badge/IndexedDB-saku__v2__db-0f7a5f?style=flat-square&logo=databricks&logoColor=white) ![LocalStorage](https://img.shields.io/badge/Web_Storage-LocalStorage-4A5568?style=flat-square&logo=googlechrome&logoColor=white) |
| **Animasi & Scroll** | ![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black) ![ScrollTrigger](https://img.shields.io/badge/ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=black) ![Lenis](https://img.shields.io/badge/Lenis_Smooth_Scroll-000000?style=flat-square) |
| **Ikon & Tipografi** | ![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=flat-square&logo=lucide&logoColor=white) ![Google Fonts](https://img.shields.io/badge/Space_Grotesk_&_Inter-4285F4?style=flat-square&logo=googlefonts&logoColor=white) |
| **API Eksternal** | ![JSON API](https://img.shields.io/badge/Fawaz_Ahmed_Currency_API-USD%2FIDR-0d5c47?style=flat-square&logo=json&logoColor=white) |

---

## Struktur Proyek

```text
saku/
├── index.html          # Landing page dan pengenalan fitur aplikasi
├── app.html            # Struktur utama, styling CSS, dan logika aplikasi
├── style.css           # Stylesheet dan animasi untuk landing page
├── manifest.json       # Konfigurasi Progressive Web App (PWA)
├── sw.js               # Service Worker untuk caching dan mode offline
├── lucide.js           # Pustaka ikon Lucide lokal (offline-ready)
├── README.md           # Dokumentasi repositori
└── assets/
    ├── logo.png        # Logo resmi aplikasi dan ikon PWA
    └── qris.png        # Kode QRIS untuk dukungan pengembang
```

---

## Cara Menjalankan Lokal

Karena aplikasi ini menggunakan *Service Worker* untuk dukungan mode *offline*, jalankan proyek melalui *local HTTP server* alih-alih membuka file HTML secara langsung:

```bash
# 1. Masuk ke direktori proyek
cd saku

# 2. Jalankan server lokal (pilih salah satu perintah berikut)
python -m http.server 8080
# atau
npx serve .
```

Setelah server berjalan, akses alamat berikut melalui peramban:
* **Landing Page:** `http://localhost:8080`
* **Aplikasi Utama:** `http://localhost:8080/app.html`

---

## Ketentuan Penggunaan dan Kontak

Proyek ini dibuat dan dikembangkan oleh **Ghibran Esa Anugrah**.
Apabila ingin menggunakan ulang, memodifikasi, atau mengembangkan proyek ini lebih lanjut, harap **mencantumkan nama pembuat asli** atau **meminta izin terlebih dahulu** melalui salah satu kontak berikut:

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
