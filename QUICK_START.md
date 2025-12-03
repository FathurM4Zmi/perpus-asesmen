# ⚡ Quick Start Guide

## 🚀 3 Langkah Cepat

### 1. Setup Database
```bash
# Buka phpMyAdmin: http://localhost/phpmyadmin
# Buat database: eduread_tb
# Import file: dbsql/db.sql
```

### 2. Konfigurasi
Edit `.env.local`:
```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=eduread_tb
```

### 3. Jalankan
```bash
npm install
npm run dev
```

Buka: **http://localhost:3000**

---

## 🔑 Login Cepat

| Role | Username | Password |
|------|----------|----------|
| **Admin** | admin1 | admin123 |
| **Siswa** | siswa1 | siswa123 |

---

## ✅ Checklist

- [ ] MySQL running
- [ ] Database `eduread_tb` dibuat
- [ ] File `db.sql` sudah diimport
- [ ] File `.env.local` sudah dikonfigurasi
- [ ] `npm install` sudah dijalankan
- [ ] Aplikasi berjalan di port 3000

---

## 🆘 Troubleshooting Cepat

**Error koneksi database?**
→ Cek MySQL running & kredensial di `.env.local`

**Port 3000 sudah dipakai?**
→ Jalankan: `npm run dev -- -p 3001`

**Module not found?**
→ Jalankan: `npm install`

---

## 📚 Dokumentasi Lengkap

- **Setup Detail**: Baca `INSTRUKSI_LENGKAP.md`
- **Daftar Fitur**: Baca `FITUR_LENGKAP.md`
- **Cara Pakai**: Baca `CARA_PAKAI.txt`

---

**Selamat mencoba! 🎉**
