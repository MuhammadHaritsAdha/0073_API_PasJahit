# PasJahit (Backend REST API)

Layanan Backend REST API untuk aplikasi manajemen usaha jahit **PasJahit** berbasis **Node.js**, **Express.js**, dan **PostgreSQL** di Supabase, dengan autentikasi **JWT** (*Access Token* dan *Refresh Token*) serta otorisasi berbasis peran (`admin` dan `tailor`). Proyek akhir mata kuliah **Pengembangan Aplikasi Mobile 2026**.

- **Mahasiswa:** Muhammad Harits Adha (NIM `20240140073`)
- **Dosen Pengampu:** Haris Setyawan, S.T., M.Eng
- **Repositori Mobile (Android):** [0073_PasJahit](https://github.com/MuhammadHaritsAdha/0073_PasJahit)
- **Dokumen Acuan:** SRS v0.4

---

## 1. Ringkasan Modul & Endpoint

| No | Modul | Base Endpoint | Metode | Peran |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Autentikasi (Login, JWT, Refresh Token, Logout) | `/api/auth` | `POST` | Publik (`login`, `refresh`); sesi terautentikasi (`logout`) |
| 2 | Manajemen Karyawan (`users`) | `/api/users` | `GET`, `POST`, `PUT`, `DELETE` | Admin (termasuk pembuatan akun `tailor`) |
| 3 | Manajemen Pelanggan (`customers`) | `/api/customers` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor (hapus: Admin) |
| 4 | Katalog Model Pakaian (`garment_models`) | `/api/garment-models` | `GET`, `POST`, `PUT`, `DELETE` | Admin (CRUDS); Tailor (baca dan cari) |
| 5 | Manajemen Pesanan dan Ukuran Tubuh (`orders`) | `/api/orders` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor (hapus dan ubah harga: Admin) |
| 6 | Manajemen Jadwal Fitting (`fittings`, Fitting 1–3) | `/api/fittings` | `GET`, `POST`, `PUT`, `DELETE` | Admin, Tailor (hapus: Admin) |

---

## 2. Status Pengembangan (Sisi Backend API)

**Legenda:** ✅ Selesai | 🚧 Sedang dikerjakan | ⬜ Belum dimulai

| Modul / Komponen | Status | Catatan |
| :--- | :-: | :--- |
| Perancangan ERD, Kamus Data & Spesifikasi API | ✅ | SRS v0.4 selesai; mencakup ERD, kamus data, dan spesifikasi API. |
| Setup proyek Express.js & koneksi PostgreSQL | ✅ | Express.js, Supabase PostgreSQL Session Pooler dengan RLS aktif, 6 tabel DDL, seeding admin, dan `/api/health` merespons HTTP 200 OK. |
| Autentikasi JWT, Refresh Token & Role Middleware | ✅ | `POST /api/auth/login`, `/api/auth/refresh`, dan `/api/auth/logout` telah diuji dengan Postman dan merespons HTTP 200 OK. |
| CRUDS Pelanggan (`/api/customers`) | ⬜ | Belum dimulai. |
| CRUDS Model Pakaian (`/api/garment-models`) | ⬜ | Belum dimulai. |
| CRUDS Pesanan (`/api/orders`) | ⬜ | Belum dimulai. |
| CRUDS Fitting (`/api/fittings`) | ⬜ | Belum dimulai. |
| CRUDS Pengguna (`/api/users`) | ⬜ | Belum dimulai. |

> Status diperbarui per 17 Desember 2026.

---

## 3. Progress Mingguan (Weekly Progress)

Berikut adalah linimasa pengembangan proyek PasJahit (Backend REST API) berdasarkan riwayat git commit:

📅 **Minggu 1 (12 – 18 November 2026)**
- **Perancangan Konsep**: Merancang konsep dan ruang lingkup proyek, aktor sistem (`admin` dan `tailor`), serta arsitektur awal. Tahap ini berfokus pada dokumen dan belum menghasilkan commit kode.

📅 **Minggu 2 (19 – 25 November 2026)**
- **Analisis Kebutuhan & Rancangan API**: Menyusun kebutuhan fungsional, skenario *Stimulus/Response*, skema data, dan rancangan *endpoint* REST API. Tahap ini belum menghasilkan commit kode.

📅 **Minggu 3 (26 November – 3 Desember 2026)**
- **Finalisasi Spesifikasi**: Menyelesaikan spesifikasi API, kebutuhan keamanan, dan kamus data enam tabel PostgreSQL dalam dokumen SRS v0.1–v0.4. Tahap ini belum menghasilkan commit kode.

📅 **Minggu 4 (4 – 10 Desember 2026)**
- **Tahap Perencanaan**: Belum ada commit backend dalam rentang tanggal ini pada riwayat Git yang diperiksa.

📅 **Minggu 5 (11 – 17 Desember 2026)**
- **Inisialisasi & Setup Proyek** ( `251fb1b`, `ca6e808`, `6efca60`, `ace3d69` ): Membuat repositori dan README awal, mengatur `.gitignore`, serta menyiapkan `package.json` dan dependensi Express, `pg`, dan JWT.
- **Basis Data & Seeding PostgreSQL** ( `3a33b77`, `a3c4e41`, `a5abe10` ): Menambahkan DDL enam tabel PostgreSQL Supabase (`database/schema.sql`), konfigurasi koneksi pool (`src/config/db.js`), dan skrip *seeding* akun `admin` (`database/seed.js`).
- **Sistem Autentikasi & Otorisasi JWT** ( `c34bdd0`, `dc02d8e`, `f77698c`, `2b18475`, `81ac5a3`, `255d92d` ): Membuat entry point Express dan `/api/health`, helper token dan hashing, middleware autentikasi dan otorisasi peran, serta controller dan rute `/api/auth` untuk `login`, `refresh`, dan `logout`. Endpoint tersebut telah diuji melalui Postman dan merespons `200 OK`.
- **Dokumentasi Proyek** ( `c8fcb29`, `38739a1` ): Merapikan README, lalu memperbaruinya dengan status fitur, progres pengembangan, panduan menjalankan, dan struktur repositori.

📅 **Minggu 6 (18 – 24 Desember 2026)**
- *(isi setelah dikerjakan)*

📅 **Minggu 7 (25 – 29 Desember 2026)**
- *(isi setelah dikerjakan)*

---

## 4. Cara Menjalankan

### Prasyarat

- Node.js dan npm.
- Proyek Supabase PostgreSQL yang telah disiapkan dengan Session Pooler, RLS aktif, dan skema tabel dari `database/schema.sql` telah diterapkan.

### Instalasi dan konfigurasi

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Buat file `.env` di root repositori. Isi dengan kredensial Supabase Session Pooler dan secret JWT milik lingkungan Anda; jangan masukkan file ini ke Git.

   ```dotenv
   PORT=3000
   DATABASE_URL=<Supabase-Session-Pooler-connection-string>
   JWT_ACCESS_SECRET=<secret-acak-untuk-access-token>
   JWT_REFRESH_SECRET=<secret-acak-untuk-refresh-token>
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   ```

   Ganti nilai placeholder dengan nilai konfigurasi Anda sendiri. Jangan membagikan atau meng-commit nilai rahasia.

3. Pastikan skema `database/schema.sql` sudah diterapkan ke database, lalu jalankan seeding akun admin pertama:

   ```bash
   node database/seed.js
   ```

4. Jalankan server mode pengembangan:

   ```bash
   npm run dev
   ```

Server berjalan pada `http://localhost:3000` (atau port yang diatur pada `PORT`). Periksa status server melalui `GET http://localhost:3000/api/health`.

---

## 5. Struktur Repositori

```text
0073_API_PasJahit/
├── database/
│   ├── schema.sql
│   └── seed.js
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middlewares/
│   │   └── auth.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── utils/
│   │   └── token.js
│   └── index.js
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

File `.env` dan folder `node_modules/` bersifat lokal dan dikecualikan dari Git.
