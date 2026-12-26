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
| Setup proyek Express.js & koneksi PostgreSQL | ✅ | Express.js, Supabase PostgreSQL Session Pooler, Sequelize ORM dengan 6 model dan relasi, seeding admin, serta endpoint `/api/health`. |
| Autentikasi JWT, Refresh Token & Role Middleware | ✅ | Tersedia melalui `POST /api/auth/login`, `/api/auth/refresh`, dan `/api/auth/logout`, dengan middleware autentikasi dan otorisasi peran. |
| CRUDS Pengguna (`/api/users`) | ✅ | Modul CRUDS pengguna khusus admin tersedia. |
| CRUDS Pelanggan (`/api/customers`) | ✅ | Modul CRUDS pelanggan tersedia. |
| CRUDS Model Pakaian (`/api/garment-models`) | ✅ | Modul CRUDS model pakaian tersedia. |
| CRUDS Pesanan (`/api/orders`) | ✅ | Modul CRUDS pesanan tersedia. |
| CRUDS Fitting (`/api/fittings`) | ✅ | Modul CRUDS fitting tersedia. |
| Dokumentasi OpenAPI / Swagger UI & Deployment Vercel | ✅ | Dokumentasi tersedia di `/api-docs`; live Swagger UI: [0073pasjahitpws.vercel.app/api-docs](https://0073pasjahitpws.vercel.app/api-docs). |

> Status diperbarui per 26 Desember 2026.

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
- Konfigurasi Sequelize ORM/CLI, koneksi Supabase PostgreSQL, migrasi model Sequelize, *seeding* admin, dan penyesuaian autentikasi JWT. Commit: `d4ef2da` (konfigurasi), `e1dbd0f` (migrasi model dan penyesuaian).

📅 **Minggu 6 (18 – 24 Desember 2026)**
- Penyelesaian lima modul CRUDS (`/api/users`, `/api/customers`, `/api/garment-models`, `/api/orders`, `/api/fittings`), dokumentasi OpenAPI / Swagger UI (`/api-docs`), dan konfigurasi deployment Vercel. Commit: `21e52f3` (users), `123d9f3` (customers), `00ec4fa` (garment models), `c647d91` (orders), `bed96ed` (fittings), dan `7e10e40` (Swagger UI / OpenAPI).

📅 **Minggu 7 (25 – 29 Desember 2026)**
- Migrasi backend ke struktur root tanpa `src/`, pembaruan konfigurasi Sequelize dan Vercel, pemindahan validasi input, serta penyesuaian Swagger UI dan OpenAPI tanpa fitur khusus PWS. Commit: `45a9f61` (entry point, konfigurasi root, validasi, dokumentasi, dan deployment), `cb6cf92` (Sequelize ORM, model, relasi, serta seeding), `a72c27c` (auth), `c2785be` (users), `b92738f` (customers), `2baf242` (garment models), `cdffe9d` (orders), dan `0347776` (fittings).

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

4. Jalankan server secara langsung atau dalam mode pengembangan:

   ```bash
   node index.js
   # atau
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
├── config/
│   ├── config.js
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── customerController.js
│   ├── fittingController.js
│   ├── garmentModelController.js
│   ├── orderController.js
│   └── userController.js
├── docs/
│   ├── openapi.json
│   └── swagger.js
├── middlewares/
│   └── auth.js
├── models/
│   ├── customer.js
│   ├── fitting.js
│   ├── garmentModel.js
│   ├── index.js
│   ├── order.js
│   ├── refreshToken.js
│   └── user.js
├── routes/
│   ├── authRoutes.js
│   ├── customerRoutes.js
│   ├── fittingRoutes.js
│   ├── garmentModelRoutes.js
│   ├── orderRoutes.js
│   └── userRoutes.js
├── utils/
│   ├── token.js
│   └── validators.js
├── .gitignore
├── .sequelizerc
├── index.js
├── package-lock.json
├── package.json
├── README.md
└── vercel.json
```

File `.env` dan folder `node_modules/` bersifat lokal dan dikecualikan dari Git.
