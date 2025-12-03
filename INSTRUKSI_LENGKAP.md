# 📚 Instruksi Lengkap - Sistem Perpustakaan SMK Taruna Bhakti

## 🎯 Langkah-Langkah Setup

### 1️⃣ Persiapan Database

**A. Pastikan MySQL sudah running**
- Buka XAMPP/WAMP/MAMP
- Start Apache dan MySQL

**B. Buat Database**
1. Buka browser, akses: `http://localhost/phpmyadmin`
2. Klik tab "Databases"
3. Buat database baru dengan nama: `eduread_tb`
4. Klik database tersebut
5. Klik tab "Import"
6. Pilih file: `dbsql/db.sql`
7. Klik "Go" untuk import

### 2️⃣ Konfigurasi Aplikasi

**Edit file `.env.local`** (sudah ada di root folder):

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=eduread_tb

NEXTAUTH_SECRET=your-secret-key-change-this
NEXTAUTH_URL=http://localhost:3000
```

**Catatan:**
- Jika password MySQL Anda tidak kosong, isi `DB_PASSWORD`
- Jika port MySQL berbeda, ubah `DB_PORT`

### 3️⃣ Install Dependencies

Buka terminal/command prompt di folder project, jalankan:

```bash
npm install
```

### 4️⃣ Test Koneksi Database (Opsional)

Jalankan aplikasi:
```bash
npm run dev
```

Buka browser, akses: `http://localhost:3000/api/test-db`

Jika berhasil, akan muncul:
```json
{
  "success": true,
  "message": "Database connected successfully!"
}
```

### 5️⃣ Jalankan Aplikasi

```bash
npm run dev
```

Buka browser: `http://localhost:3000`

---

## 👤 Akun Login Default

### 🔑 Admin
- **Username:** `admin1`
- **Password:** `admin123`
- **Akses:** Full control (CRUD semua data)

### 🔑 Petugas
- **Username:** `petugas1`
- **Password:** `petugas123`
- **Akses:** Sama seperti admin

### 🔑 Siswa
- **Username:** `siswa1`
- **Password:** `siswa123`
- **Akses:** Lihat buku, pinjam buku, lihat riwayat

---

## ✨ Fitur-Fitur

### 👨‍💼 Dashboard Admin/Petugas

#### 1. Kelola Buku
- ➕ Tambah buku baru
- ✏️ Edit data buku
- 🗑️ Hapus buku
- 📋 Lihat semua buku
- Informasi: Judul, Penulis, Penerbit, Tahun, Stok, Kategori

#### 2. Kelola Siswa
- ➕ Tambah siswa baru
- ✏️ Edit data siswa
- 🗑️ Hapus siswa
- 📋 Lihat semua siswa
- Informasi: NIS, Nama, Kelas

#### 3. Kelola Kategori Buku
- ➕ Tambah kategori
- ✏️ Edit kategori
- 🗑️ Hapus kategori
- Contoh: Novel, Teknologi, Pelajaran, Referensi

#### 4. Kelola Kelas
- ➕ Tambah kelas
- ✏️ Edit kelas
- 🗑️ Hapus kelas
- Contoh: X RPL 1, XI RPL 2

#### 5. Lihat Peminjaman
- 📊 Semua data peminjaman
- Status: Dipinjam / Dikembalikan
- Tanggal pinjam dan kembali

### 👨‍🎓 Dashboard Siswa

#### 1. Daftar Buku
- 📚 Lihat semua buku tersedia
- Informasi lengkap setiap buku
- Status stok real-time
- Pilih multiple buku untuk dipinjam

#### 2. Pinjam Buku
- ✅ Pilih buku yang ingin dipinjam
- 📦 Bisa pilih lebih dari 1 buku sekaligus
- 🔄 Stok otomatis berkurang
- ⏰ Masa peminjaman: 7 hari

#### 3. Riwayat Peminjaman
- 📜 Lihat semua peminjaman
- 🏷️ Status peminjaman
- 📅 Tanggal pinjam & kembali
- 🔍 Track peminjaman aktif

---

## 🔧 Troubleshooting

### ❌ Error: Cannot connect to database

**Solusi:**
1. Pastikan MySQL sudah running
2. Cek username dan password di `.env.local`
3. Pastikan database `eduread_tb` sudah dibuat
4. Test koneksi: `http://localhost:3000/api/test-db`

### ❌ Error: Port 3000 already in use

**Solusi:**
```bash
# Gunakan port lain
npm run dev -- -p 3001
```

### ❌ Error: Module not found

**Solusi:**
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules
npm install
```

### ❌ Error: NextAuth configuration

**Solusi:**
1. Pastikan file `.env.local` ada
2. Pastikan `NEXTAUTH_SECRET` sudah diisi
3. Restart development server

---

## 📊 Struktur Database

```
users
├── id (PK)
├── username
├── password
├── role (admin/petugas/siswa)
└── created_at

siswa
├── id (PK)
├── nis
├── nama
└── id_kelas (FK)

kelas
├── id (PK)
└── nama_kelas

buku
├── id (PK)
├── judul
├── penulis
├── penerbit
├── tahun
├── stok
└── id_kategori (FK)

kategori_buku
├── id (PK)
└── nama_kategori

peminjaman
├── id (PK)
├── id_user (FK)
├── tanggal_pinjam
├── tanggal_kembali
└── status

detail_peminjaman
├── id (PK)
├── id_peminjaman (FK)
├── id_buku (FK)
└── jumlah
```

---

## 🚀 Tips Penggunaan

1. **Login pertama kali:** Gunakan akun admin untuk setup data awal
2. **Tambah data master:** Buat kategori dan kelas terlebih dahulu
3. **Input buku:** Pastikan kategori sudah ada
4. **Input siswa:** Pastikan kelas sudah ada
5. **Test peminjaman:** Login sebagai siswa untuk test fitur peminjaman

---

## 📞 Support

Jika ada masalah atau pertanyaan, silakan hubungi developer atau buat issue di repository.

---

**Selamat menggunakan Sistem Perpustakaan SMK Taruna Bhakti! 📚✨**
