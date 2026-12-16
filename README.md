# PasJahit (Backend REST API)

Layanan Backend REST API untuk aplikasi manajemen usaha jahit **PasJahit** berbasis **Node.js**, **Express.js**, dan **PostgreSQL** (*cloud* Supabase) dengan autentikasi **JWT** (*Access Token* & *Refresh Token*) serta *role-based authorization* (`admin` dan `tailor`)[cite: 1, 3].  
Proyek akhir mata kuliah **Pengembangan Aplikasi Mobile 2026**[cite: 1].

- **Mahasiswa:** Muhammad Harits Adha (NIM `20240140073`)[cite: 1]
- **Dosen Pengampu:** Haris Setyawan, S.T., M.Eng[cite: 1]
- **Repositori Mobile (Android):** [0073_PasJahit]([isi link])[cite: 1]
- **Dokumen Acuan:** `docs/PasJahit_SRS_0073.docx` (SRS v0.4)[cite: 1]

---

## 1. Ringkasan Modul & Endpoint

| No | Modul | Base Endpoint | Metode | Peran |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Autentikasi (Login, JWT, Refresh Token, Logout) | `/api/auth` | `POST` | Publik (`login`, `refresh`); Login (`logout`)[cite: 1, 3] |
| 2 | Manajemen Karyawan (`users`) | `/api/users` | `GET`, `POST`, `PUT`, `DELETE` | Admin (termasuk pembuatan akun `tailor`)[cite: 1, 3] |
| 3 | Manajemen Pelanggan (`customers`) | `/api/customers` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor *(Delete: Admin)*[cite: 1, 3] |
| 4 | Katalog Model Pakaian (`garment_models`) | `/api/garment-models` | `GET`, `POST`, `PUT`, `DELETE` | Admin *(CRUDS)*; Tailor *(Read, Search)*[cite: 1, 3] |
| 5 | Manajemen Pesanan dan Ukuran Tubuh (`orders`) | `/api/orders` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor *(Delete: Admin; Ubah harga: Admin)*[cite: 1, 3] |
| 6 | Manajemen Jadwal Fitting (`fittings`, Fitting 1–3) | `/api/fittings` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor *(Delete: Admin)*[cite: 1, 3] |

---

## 2. Status Fitur (Sisi Backend API)

**Legenda:** ✅ Selesai | 🚧 Sedang dikerjakan | ⬜ Belum dimulai

| Modul / Komponen | Status | Catatan |
| :--- | :-: | :--- |
| Skema & Kamus Data SRS v0.4 | ✅ | 6 tabel PostgreSQL *cloud* Supabase[cite: 1] |
| Setup proyek Express.js & koneksi DB | ⬜ | |
| Autentikasi JWT & otorisasi peran | ⬜ | |
| Manajemen Karyawan | ⬜ | |
| Manajemen Pelanggan | ⬜ | |
| Katalog Model Pakaian | ⬜ | |
| Manajemen Pesanan dan Ukuran Tubuh | ⬜ | |
| Manajemen Jadwal Fitting (1–3) | ⬜ | |

> *Tabel ini diperbarui setiap minggu.*

---

## 3. Progress Mingguan (Weekly Progress)

Minggu 1 sampai 3 (Pertemuan 9 sampai 12) dipakai untuk menyusun dokumen SRS sehingga belum ada kode. Laporan ditulis sesuai kondisi sebenarnya[cite: 1].

### Minggu 1 (Pertemuan 9 - 10, 12 - 18 November 2026)
**Penyusunan SRS bagian awal:**
- **Bab 1 Introduction:** tujuan dokumen (1.1), konvensi penulisan dan kode `REQ` (1.2), target pembaca (1.3), ruang lingkup PasJahit beserta batasannya (1.4), referensi (1.5), dan daftar singkatan (1.6)[cite: 1].
- **Bab 2 Overall Description:** perspektif produk (aplikasi Android, Backend Express.js, PostgreSQL cloud), ringkasan fitur, kelas pengguna `admin` dan `tailor`, lingkungan operasi, batasan desain, dan asumsi[cite: 1].

### Minggu 2 (Pertemuan 10 - 11, 19 - 25 November 2026)
**Penyusunan SRS bagian fitur:**
- **Bab 3 System Features:** deskripsi dan prioritas, skenario *Stimulus/Response*, dan kebutuhan fungsional (kode `REQ`) untuk Autentikasi (3.1), Manajemen Pelanggan (3.2), Katalog Model Pakaian (3.3), Manajemen Pesanan dan Ukuran Tubuh (3.4), dan Manajemen Jadwal Fitting (3.5)[cite: 1].

### Minggu 3 (Pertemuan 11 - 12, 26 November - 3 Desember 2026)
**Penyusunan SRS bagian pelengkap, draft, dan revisi:**
- **Bab 4 External Interface Requirements:** antarmuka pengguna, perangkat keras, perangkat lunak (rancangan *endpoint* API), dan komunikasi[cite: 1].
- **Bab 5 Other Nonfunctional Requirements & Bab 6 Other Requirements:** kinerja, keselamatan, keamanan, atribut kualitas, basis data, manajemen proyek, internasionalisasi, dan legal[cite: 1].
- **Appendix A (Glossary):** penyusunan glosarium dan draft SRS v0.1 (20 November 2026)[cite: 1].
- **Revisi sesuai Pedoman Project Akhir PAM 2026 (v0.2 sampai v0.4, 1 sampai 3 Desember 2026):**
  - Bab 3.6 Manajemen Karyawan (baru) sebagai fitur CRUDS kelima, dan Bab 3.7 Ekspor dan Baca File Lokal (baru) untuk syarat *file storage*[cite: 1].
  - Bab 3.1: register akun `tailor` hanya oleh `admin`. Bab 3.3: Create, Update, Delete Katalog hanya `admin`. Bab 3.5: Fitting 1 sampai 3 per pesanan beserta aturan urutan tanggalnya[cite: 1].
  - Bab 5.3 dan 6.1: NFR keamanan dan kebutuhan basis data (6 tabel, PostgreSQL cloud Supabase)[cite: 1].
  - Appendix B (baru): ERD, Use Case Diagram, empat Activity Diagram, dan Kamus Data. Appendix C: Issues List[cite: 1].
- **Hasil:** SRS v0.4 selesai dan dikumpulkan[cite: 1].

### Minggu 4 (Pertemuan 12 - 13, 4 - 10 Desember 2026)
- **Setup repositori:** membuat repositori `0073_API_PasJahit` dan dokumentasi `README.md`. **Commit:** `[isi hash]`[cite: 1]
- **Rencana:** inisialisasi proyek Node.js/Express.js, koneksi PostgreSQL Supabase, dan skrip skema tabel[cite: 1].

### Minggu 5 (Pertemuan 13 - 14, 11 - 17 Desember 2026)
- *(isi setelah dikerjakan)*[cite: 1]

### Minggu 6 (Pertemuan 14 - 15, 18 - 24 Desember 2026)
- *(isi setelah dikerjakan)*[cite: 1]

### Minggu 7 (Pertemuan 15 - 16, 25 - 29 Desember 2026)
- *(isi setelah dikerjakan)*[cite: 1]

---

## 4. Cara Menjalankan

Akan diisi setelah dependensi dan konfigurasi *environment* server tersedia. Aplikasi Android berada di repositori [`0073_PasJahit`]([isi link])[cite: 1].

---

## 5. Struktur Repositori

Layanan Backend REST API berada di *root* repositori ini[cite: 1]:

```text
0073_API_PasJahit/
└── README.md