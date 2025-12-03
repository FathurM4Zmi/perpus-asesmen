# 📚 Sistem Perpustakaan SMK Taruna Bhakti

Website perpustakaan sekolah dengan fitur peminjaman buku untuk Admin, Petugas, dan Siswa.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
1. Buat database MySQL bernama `eduread_tb`
2. Import file `dbsql/db.sql`

### 3. Konfigurasi
Edit `.env.local`:
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=eduread_tb
```

### 4. Jalankan
```bash
npm run dev
```

Akses: http://localhost:3000

## 👥 Akun Demo

| Role | Username | Password |
|------|----------|----------|
| Admin | admin1 | admin123 |
| Petugas | petugas1 | petugas123 |
| Siswa | siswa1 | siswa123 |

## ✨ Fitur

### Admin & Petugas
- ✅ CRUD Buku (Create, Read, Update, Delete)
- ✅ CRUD Siswa
- ✅ CRUD Kategori Buku
- ✅ CRUD Kelas
- ✅ Manajemen Peminjaman

### Siswa
- ✅ Browse Buku
- ✅ Pinjam Buku (Multiple Selection)
- ✅ Riwayat Peminjaman
- ✅ Status Peminjaman

## 🛠️ Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Database**: MySQL
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Database Driver**: mysql2

## 📁 Struktur Database

- `users` - Data pengguna (admin, petugas, siswa)
- `siswa` - Data siswa
- `kelas` - Data kelas
- `buku` - Data buku
- `kategori_buku` - Kategori buku
- `peminjaman` - Data peminjaman
- `detail_peminjaman` - Detail buku yang dipinjam
- `pengembalian` - Data pengembalian
- `riwayat_login` - Log aktivitas login

## 📝 Lisensi
MIT
