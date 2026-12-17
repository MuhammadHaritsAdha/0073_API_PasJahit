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

### Minggu 1 (Pertemuan 9–10, 12–18 November 2026)
**Penyusunan SRS bagian awal (tanpa kode):**
- Bab 1: tujuan dokumen, konvensi penulisan dan kode `REQ`, target pembaca, ruang lingkup dan batasan PasJahit, referensi, serta singkatan.
- Bab 2: perspektif produk, ringkasan fitur, kelas pengguna `admin` dan `tailor`, lingkungan operasi, batasan desain, dan asumsi.

### Minggu 2 (Pertemuan 10–11, 19–25 November 2026)
**Penyusunan SRS bagian fitur (tanpa kode):**
- Bab 3: deskripsi dan prioritas fitur, skenario *Stimulus/Response*, serta kebutuhan fungsional untuk autentikasi, pelanggan, katalog model pakaian, pesanan dan ukuran tubuh, serta jadwal fitting.

### Minggu 3 (Pertemuan 11–12, 26 November–3 Desember 2026)
**Penyusunan, pelengkapan, dan revisi SRS (tanpa kode):**
- Bab 4–6 dan Appendix A: kebutuhan antarmuka eksternal, kebutuhan nonfungsional dan lainnya, serta glosarium.
- SRS v0.1 disusun pada 20 November 2026; revisi v0.2–v0.4 dilakukan pada 1–3 Desember 2026.
- Revisi menambahkan Manajemen Karyawan dan Ekspor/Baca File Lokal, aturan peran dan alur fitting, kebutuhan keamanan dan basis data, ERD, Use Case Diagram, Activity Diagram, Kamus Data, dan Issues List.
- **Hasil:** SRS v0.4 selesai dan dikumpulkan. Tidak ada commit kode pada minggu ini.

### Minggu 4 (Pertemuan 12–13, 4–10 Desember 2026)
- Setup repositori backend, konfigurasi `.gitignore` untuk mengecualikan `.env` dan `node_modules/` — commit `ca6e808`.
- Inisialisasi konfigurasi proyek Node.js/Express.js dan dependensi — commit `6efca60`.
- Pembuatan DDL PostgreSQL untuk enam tabel sesuai kamus data — commit `3a33b77`.
- Penambahan entry point awal server Express.js — commit `c34bdd0`.

### Minggu 5 (Pertemuan 13–14, 11–17 Desember 2026)
- Konfigurasi pool PostgreSQL Supabase Session Pooler — commit `a3c4e41`; penambahan seeding akun admin — commit `a5abe10`.
- Implementasi helper pembuatan, verifikasi, dan hashing JWT — commit `dc02d8e`; middleware autentikasi JWT dan otorisasi peran — commit `f77698c`.
- Implementasi controller login, refresh token, dan logout — commit `2b18475`; routing `/api/auth` — commit `81ac5a3`; pendaftaran rute pada server Express.js — commit `255d92d`.
- Pengujian `/api/health` serta endpoint login, refresh, dan logout dengan Postman; seluruh endpoint tersebut telah teruji merespons HTTP 200 OK. Implementasi endpoint yang diuji tercatat pada commit `255d92d` (server dan health check), `2b18475` (controller), serta `81ac5a3` (routing autentikasi).
- Pembaruan versi dependensi Express.js dan PostgreSQL (`pg`) — commit `ace3d69`.

### Minggu 6 (Pertemuan 14–15, 18–24 Desember 2026)
- **Rencana/target:** mulai implementasi lima modul CRUDS: pelanggan, model pakaian, pesanan, fitting, dan pengguna.

### Minggu 7 (Pertemuan 15–16, 25–29 Desember 2026)
- **Rencana/target:** melanjutkan dan menguji lima modul CRUDS serta integrasi endpoint.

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
