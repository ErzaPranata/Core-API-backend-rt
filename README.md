# 🏢 Management RT – Core Backend REST API Engine

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Swagger](https://img.shields.io/badge/-Swagger-%23C3E88D?style=for-the-badge&logo=swagger&logoColor=black)

**Management RT** adalah *backend RESTful API* performa tinggi yang dirancang sebagai pusat kendali (*brain engine*) digitalisasi sistem operasional lingkungan RT. Proyek ini mentransformasi administrasi warga, pencatatan keuangan, hingga sistem pos keamanan lingkungan dari metode konvensional menjadi terpusat, modern, aman, dan *realtime*[cite: 4].

Dirancang menggunakan **NestJS** dengan menerapkan *Modular Architecture* dan prinsip *Clean Code*, aplikasi ini menjamin keterawatan kode (*maintainability*), keandalan transaksional (*data integrity*), serta kemudahan integrasi dengan aplikasi *Frontend* (Mobile/Web).

---

## 📑 Daftar Isi

- [Fitur Utama Backend Engine](#-fitur-utama-backend-engine)
- [Tech Stack & Library](#-tech-stack--library)
- [Panduan Instalasi & Memulai](#-panduan-instalasi--memulai)
- [Pengujian API via Swagger UI](#-pengujian-api-via-swagger-ui)
- [Daftar Akun Seeder Testing](#-daftar-akun-seeder-testing)

---

## 🚀 Fitur Utama Backend Engine

### 1. 🔑 Otentikasi & Keamanan Akses Bertingkat (RBAC)
* **JWT Authentication:** Proteksi seluruh endpoint menggunakan token JWT (*JSON Web Token*) terenkripsi.
* **Role-Based Access Control (RBAC):** Memisahkan hak akses secara spesifik untuk 5 peran pengguna[cite: 4]:
  * **Ketua RT:** Approval surat, persetujuan pinjaman, aduan warga, dan konfigurasi sistem.
  * **Bendahara:** Eksekusi Kas RT, transaksi tabungan, iuran warga, dan angsuran pinjaman.
  * **Sekretaris:** Pengelolaan pengumuman, notulen rapat, dan agenda kegiatan[cite: 4].
  * **Satpam:** Akses E-Visitor / Pos Keamanan dan log kunjungan tamu.
  * **Warga:** Profil pribadi, pengajuan surat/pinjaman, aduan, polling, dan registrasi UMKM[cite: 4].

### 2. 💰 Ekosistem Keuangan & Transaksional Terpadu
* **Kas RT Multi-Rekening:** Pencatatan arus kas (Pemasukan/Pengeluaran) terpisah untuk kas Tunai maupun Bank (BRI, BCA, Mandiri, DANA)[cite: 3, 4].
* **Otomatisasi Iuran:** Pengelolaan tagihan iuran bulanan warga beserta tracking status pembayaran[cite: 3, 4].
* **Tabungan Warga:** Pencatatan transaksi setor dan tarik tabungan per warga[cite: 4].
* **Manajemen Pinjaman & Angsuran:** Alur pengajuan pinjaman oleh warga, sistem persetujuan (*approval* pengurus), dan tracking angsuran hingga lunas[cite: 4].
* **Digital Arisan RT:** Pengelolaan kelompok arisan dan sistem pengocokan pemenang (*randomizer*) otomatis berbasis sistem[cite: 4].

### 3. 📄 Layanan Operasional Warga & E-Visitor
* **E-Surat Pengantar:** Alur pengajuan surat pengantar warga secara online beserta sistem persetujuan Ketua RT[cite: 3, 4].
* **Pos Keamanan (Buku Tamu Digital):** Logging kunjungan tamu masuk/keluar di pos ronda oleh Satpam[cite: 3, 4].
* **Laporan & Aduan Warga:** Penampungan aduan fasilitas/lingkungan lengkap dengan tracking status (*Pending*, *In Progress*, *Resolved*) dan tanggapan pengurus[cite: 3, 4].
* **Peminjaman Inventaris RT:** Logging peminjaman dan pengembalian aset milik RT oleh warga[cite: 3, 4].

### 4. 🤝 Komunitas, Sosial, & Pemberdayaan Ekonomi
* **Live Polling & Voting:** Sistem pengumpulan aspirasi warga dengan kalkulasi persentase suara secara *realtime* (1 Warga = 1 Vote)[cite: 3, 4].
* **Direktori UMKM Warga:** Wadah promosi usaha/jasa milik warga setempat[cite: 4].
* **Bantuan Sosial (Bansos):** Pendataan terstruktur warga penerima program bantuan sosial[cite: 4].
* **Agenda & Notulensi:** Kalender kegiatan RT, pencatatan hasil rapat (notulen), serta susunan pengurus RT[cite: 4].

### 5. 🛡️ Keandalan Sistem & Dokumentasi Interaktif
* **Personal User Dashboard (`/dashboard/me`):** Endpoint khusus untuk menarik ringkasan data personal warga yang sedang login[cite: 4].
* **Data Integrity via Prisma Transactions:** Menjamin transaksi keuangan (Kas, Tabungan, Pinjaman) aman dari kebocoran data[cite: 4].
* **Nuclear Reset System:** Fitur pembersihan total data operasional terisolasi yang dilindungi konfirmasi password admin[cite: 3, 4].
* **Swagger / OpenAPI Specification:** Dokumentasi API interaktif yang otomatis meng-generate form testing dan DTO validation[cite: 3, 4].

---

## 🛠️ Tech Stack & Library

* **Framework Engine:** NestJS (Node.js)[cite: 3, 4]
* **Language:** TypeScript (ES2023 / NodeNext)[cite: 3, 4]
* **Database & ORM:** PostgreSQL & Prisma ORM[cite: 3, 4]
* **Authentication:** Passport.js & `@nestjs/jwt` (Bcrypt untuk Hashing Password)[cite: 3, 4]
* **Validation & DTO:** `class-validator` & `class-transformer`[cite: 3, 4]
* **API Documentation:** Swagger UI (`@nestjs/swagger`)[cite: 3, 4]

---

## 🔧 Panduan Instalasi & Memulai

### 1. Prerequisites
Pastikan perangkat kamu telah terinstall:
* **Node.js** (Versi 18 atau lebih baru)
* **PostgreSQL Database**

### 2. Clone Repository
```bash
git clone [https://github.com/username/backend-rt.git](https://github.com/username/backend-rt.git)
cd backend-rt

```

### 3. Install Dependencies

```bash
npm install

```

### 4. Konfigurasi Environment Variable

Buat file `.env` di root folder proyek dan sesuaikan kredensial database kamu:

```env
DATABASE_URL="postgresql://postgres:password_kamu@localhost:5432/backend_rt?schema=public"
JWT_SECRET="super_secret_key_rt_pintar_2026"
PORT=3000

```

### 5. Run Database Migration & Generate Client

```bash
npx prisma migrate dev --name init_system
npx prisma generate

```

### 6. Seed Database dengan Data Dummy Complete

```bash
npx prisma db seed

```

### 7. Jalankan Server Development

```bash
npm run start:dev

```

Server akan berjalan di: **`http://localhost:3000`**

---

## 📚 Pengujian API via Swagger UI

Dokumentasi REST API dapat diakses secara interaktif via Swagger UI:
👉 **`http://localhost:3000/api/docs`**

### Alur Testing via Swagger:

1. Jalankan `POST /auth/login` menggunakan kredensial akun seeder di bawah.


2. Salin string `accessToken` dari response JSON.


3. Klik tombol **`Authorize`** di pojok kanan atas Swagger UI, tempel token, lalu klik **Authorize**.


4. Seluruh endpoint terproteksi siap untuk diuji secara langsung!


---

## 🔑 Daftar Akun Seeder Testing

Seluruh akun di bawah menggunakan password default: **`password123`**

| Role / Jabatan | Email Login | Nama Lengkap | Keterangan Akses |
| --- | --- | --- | --- |
| **Ketua RT** | `rt@gmail.com` | Pak Bambang | Full Akses Admin + Approval

 |
| **Bendahara** | `bendahara@gmail.com` | Ibu Ani | Akses Kas RT, Iuran, Tabungan

 |
| **Sekretaris** | `sekretaris@gmail.com` | Ibu Wulandari | Akses Pengumuman, Surat, Notulen |
| **Satpam** | `satpam@gmail.com` | Pak Tejo | Akses E-Visitor / Buku Tamu Pos

 |
| **Warga (Budi)** | `budi@gmail.com` | Budi Santoso | Akses Personal, Pinjaman Lunas Sebagian

 |
| **Warga (Siti)** | `siti@gmail.com` | Siti Rahmawati | Akses Personal, Status Pinjaman Pending, UMKM, Bansos

 |

---
