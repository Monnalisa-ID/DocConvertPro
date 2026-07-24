# 📄 Converter PDF & Word (Client-Side Document Converter)

Aplikasi web modern, cepat, dan aman untuk mengonversi dokumen **Word (.docx)** ke **PDF** dan **PDF** ke **Word (.docx)**. Seluruh proses konversi dilakukan **100% di sisi klien (Client-Side / In-Browser)** tanpa perlu mengunggah file Anda ke server luar.

![Privacy First](https://img.shields.io/badge/Privacy-100%25%20Client--Side-blueviolet)
![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Fitur Utama

- 🔄 **Konversi Dua Arah**:
  - **Word to PDF**: Mengonversi dokumen `.docx` menjadi file `.pdf` siap cetak/simpan.
  - **PDF to Word**: Mengekstrak teks dari file `.pdf` dan mengemasnya kembali menjadi dokumen `.docx` yang dapat diedit.
- 🔒 **100% Jaminan Privasi & Keamanan (Privasi Utama)**:
  - File Anda **tidak pernah diunggah** ke internet/server manapun.
  - Semua pembacaan, analisis, dan pembuatan dokumen dieksekusi secara lokal menggunakan JavaScript engine di browser pengguna.
- 🌓 **Dukungan Tema Terang & Gelap (Light/Dark Mode)**:
  - Mode tampilan yang nyaman di mata dengan transisi smooth.
- 👁️ **Pratinjau Hasil (Live Preview)**:
  - Pratinjau teks dan halaman dokumen sebelum diunduh.
- ⚡ **Drag & Drop & Shortcut Keyboard**:
  - Dukungan tarik-dan-lepas file, validasi tipe file otomatis, serta navigasi keyboard cepat.
- 📱 **Desain Modern & Responsif**:
  - Dibuat dengan antarmuka yang bersih, animasi halus, dan kompatibel di layar desktop maupun mobile.

---

## 🛠️ Teknologi yang Digunakan (Tech Stack)

### **Core & Framework**
- [React 19](https://react.dev/) — Framework antarmuka pengguna berbasis komponen.
- [Vite 6](https://vitejs.dev/) — Build tool dan dev server ultra-cepat.
- [Lucide React](https://lucide.dev/) — Ikon modern dan konsisten.

### **Document Processing Engine (Sisi Klien)**
- [Mammoth.js](https://github.com/mwilliamson/mammoth.js) — Membaca & mengonversi file DOCX menjadi HTML.
- [jsPDF](https://github.com/parallax/jsPDF) — Membuat dan memformat dokumen PDF.
- [pdfjs-dist](https://mozilla.github.io/pdf.js/) — Mengekstrak teks dan struktur halaman dari PDF.
- [docx](https://docx.js.org/) — Membaca & menyusun kembali elemen dokumen menjadi file `.docx`.

### **Code Quality & Tooling**
- [Oxlint](https://oxc.rs/) — Linter JavaScript/React super cepat.

---

## 📂 Struktur Proyek

```text
converter-pdf/
├── public/                # Asset publik dasar
├── src/
│   ├── assets/            # Gambar & aset statis
│   ├── components/        # Komponen UI React
│   │   ├── DropZone.jsx          # Area upload & Drag-and-drop
│   │   ├── Footer.jsx            # Footer aplikasi & modal shortcut
│   │   ├── Header.jsx            # Header & pengubah tema
│   │   ├── ModeSelector.jsx      # Tab pemilih mode konversi
│   │   ├── ProgressIndicator.jsx # Bar indikator proses konversi
│   │   ├── ResultView.jsx        # Tampilan pratinjau & tombol unduh
│   │   └── SecurityNotice.jsx    # Informasi privasi & keamanan
│   ├── utils/
│   │   └── converter.js          # Engine konversi DOCX <-> PDF
│   ├── App.css            # Style aplikasi utama
│   ├── App.jsx            # State utama & alur proses konversi
│   ├── index.css          # CSS Variables & Design Tokens (Dark/Light)
│   └── main.jsx           # Entry point React DOM
├── index.html             # HTML template utama
├── vite.config.js         # Konfigurasi Vite
├── package.json           # Dependensi & skrip proyek
└── README.md              # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan Proyek (Getting Started)

### **Prasyarat**
Pastikan perangkat Anda sudah terpasang:
- [Node.js](https://nodejs.org/) (Versi 18.0 atau lebih baru)
- `npm` (bawaan Node.js) atau `pnpm` / `yarn`

### **Langkah-langkah Instalasi**

1. **Clone repositori atau unduh proyek**:
   ```bash
   git clone https://github.com/username/converter-pdf.git
   cd converter-pdf
   ```

2. **Install dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan (Dev Server)**:
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan secara lokal di `http://localhost:5173`.

---

## 📜 Skrip yang Tersedia

Dalam proyek ini, Anda dapat menjalankan beberapa skrip perintah:

| Perintah | Keterangan |
| :--- | :--- |
| `npm run dev` | Menjalankan Vite dev server dengan HMR (Hot Module Replacement). |
| `npm run build` | Melakukan kompilasi & pembentukan file produksi di folder `dist/`. |
| `npm run preview` | Menjalankan preview lokal dari hasil build produksi. |
| `npm run lint` | Menjalankan pengecekan linter menggunakan Oxlint. |

---

## 💡 Panduan Penggunaan

1. **Pilih Mode Konversi**:
   - Pilih tab **Word to PDF** atau **PDF to Word** pada bagian atas layar.
2. **Pilih / Drag-and-Drop File**:
   - Tarik file `.docx` atau `.pdf` ke area unggah, atau klik untuk memilih file dari perangkat Anda.
3. **Mulai Konversi**:
   - Klik tombol **Convert Now**.
4. **Pratinjau & Unduh**:
   - Setelah proses selesai, Anda dapat melihat pratinjau hasil konversi dan menekan tombol **Download File** untuk menyimpan hasilnya.

---

## 🔒 Privasi & Keamanan

Aplikasi ini dirancang dengan prinsip **Privacy First**:
- Tidak ada database, API backend, maupun server perantara.
- File diproses langsung di memori RAM browser menggunakan Javascript Web APIs.
- Setelah tab atau browser ditutup, memori sementara akan langsung dibersihkan oleh sistem browser.

---

## 📄 Lisensi

Proyek ini dibuat untuk tujuan edukasi dan penggunaan open-source di bawah lisensi [MIT License](LICENSE).
