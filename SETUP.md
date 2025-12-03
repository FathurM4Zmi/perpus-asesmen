# Setup Perpustakaan SMK Taruna Bhakti

## Langkah-langkah Setup:

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database MySQL
1. Buka phpMyAdmin atau MySQL client
2. Buat database baru bernama `eduread_tb`
3. Import file `dbsql/db.sql` ke database tersebut

### 3. Konfigurasi Database
Edit file `.env.local` sesuai dengan konfigurasi MySQL Anda:
```
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=eduread_tb

NEXTAUTH_SECRET=your-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
```

### 4. Jalankan Aplikasi
```bash
npm run dev
```

Buka browser dan akses: http://localhost:3000

## Akun Login Default:

### Admin
- Username: `admin1`
- Password: `admin123`

### Petugas
- Username: `petugas1`
- Password: `petugas123`

### Siswa
- Username: `siswa1`
- Password: `siswa123`

## Fitur:

### Admin/Petugas:
- ✅ CRUD Buku
- ✅ CRUD Siswa
- ✅ CRUD Kategori Buku
- ✅ CRUD Kelas
- ✅ Lihat Peminjaman

### Siswa:
- ✅ Lihat Daftar Buku
- ✅ Pinjam Buku (Multiple)
- ✅ Lihat Riwayat Peminjaman

## Teknologi:
- Next.js 15
- MySQL 2
- NextAuth.js
- Tailwind CSS
