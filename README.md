# PasJahit (Backend REST API)

Layanan Backend REST API untuk aplikasi manajemen usaha jahit **PasJahit** berbasis **Node.js**, **Express.js**, dan **PostgreSQL** di Supabase, dengan autentikasi **JWT** (*Access Token* dan *Refresh Token*) serta otorisasi berbasis peran (`admin` dan `tailor`). Proyek akhir mata kuliah **Pengembangan Aplikasi Mobile 2026**.

- **Live API (Vercel):** https://0073pasjahitpws.vercel.app
- **Swagger UI:** https://0073pasjahitpws.vercel.app/api-docs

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
| Setup proyek Express.js & koneksi PostgreSQL | ✅ | Express.js, Sequelize ORM/CLI, Supabase PostgreSQL, seeding admin, dan `/api/health` merespons HTTP 200 OK. |
| Autentikasi JWT, Refresh Token & Role Middleware | ✅ | `POST /api/auth/login`, `/api/auth/refresh`, dan `/api/auth/logout` tersedia dengan middleware autentikasi dan otorisasi peran. |
| CRUDS Pelanggan (`/api/customers`) | ✅ | Modul CRUDS pelanggan tersedia. |
| CRUDS Model Pakaian (`/api/garment-models`) | ✅ | Modul CRUDS model pakaian tersedia. |
| CRUDS Pesanan (`/api/orders`) | ✅ | Modul CRUDS pesanan tersedia. |
| CRUDS Fitting (`/api/fittings`) | ✅ | Modul CRUDS fitting tersedia. |
| CRUDS Pengguna (`/api/users`) | ✅ | Modul CRUDS pengguna khusus admin tersedia. |
| Dokumentasi Swagger UI & Deployment Vercel | ✅ | Dokumentasi tersedia di `/api-docs`; deployment diuji melalui `/api/health` dan `/api/users`. |

> Status diperbarui per 24 Desember 2026.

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

📅 **Minggu 5 (11 - 17 Desember 2026)**
- Konfigurasi Sequelize ORM/CLI, koneksi Supabase PostgreSQL, migrasi model Sequelize, *seeding* admin, dan penyesuaian autentikasi JWT. Commit: `d4ef2da` (konfigurasi), `e1dbd0f` (migrasi model dan penyesuaian).

📅 **Minggu 6 (18 - 24 Desember 2026)**
- Penyelesaian lima modul CRUDS (`/api/users`, `/api/customers`, `/api/garment-models`, `/api/orders`, `/api/fittings`), dokumentasi Swagger UI (`/api-docs`), dan deployment Vercel. Endpoint `/api/health` dan `/api/users` teruji `200 OK`. Commit modul dan Swagger UI: `21e52f3`, `123d9f3`, `00ec4fa`, `c647d91`, `bed96ed`, `7e10e40`.

📅 **Minggu 7 (25 - 29 Desember 2026)**
- Target integrasi penuh dengan aplikasi mobile Android `0073_PasJahit` dan pengujian end-to-end.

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
