# 📁 Struktur Project - Perpustakaan SMK Taruna Bhakti

## 🗂️ Root Directory

```
projectpwd/
├── 📁 .next/                    # Build output Next.js (auto-generated)
├── 📁 dbsql/                    # Database files
│   └── db.sql                   # Schema & data MySQL
├── 📁 node_modules/             # Dependencies (auto-generated)
├── 📁 public/                   # Static assets
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── 📁 src/                      # Source code (lihat detail di bawah)
├── .env.local                   # Environment variables (DATABASE CONFIG)
├── .gitignore                   # Git ignore rules
├── CARA_PAKAI.txt              # Panduan penggunaan (TXT)
├── eslint.config.mjs           # ESLint configuration
├── FITUR_LENGKAP.md            # Dokumentasi fitur lengkap
├── INSTRUKSI_LENGKAP.md        # Instruksi setup lengkap
├── jsconfig.json               # JavaScript configuration
├── next.config.mjs             # Next.js configuration
├── package.json                # Dependencies & scripts
├── package-lock.json           # Lock file dependencies
├── postcss.config.mjs          # PostCSS configuration
├── QUICK_START.md              # Quick start guide
├── README.md                   # Project overview
├── SETUP.md                    # Setup instructions
└── STRUKTUR_PROJECT.md         # File ini
```

---

## 📂 Struktur Folder `src/`

```
src/
├── 📁 app/                      # Next.js App Router
│   ├── 📁 admin/                # Admin folder (kosong, reserved)
│   ├── 📁 api/                  # API Routes
│   │   ├── 📁 auth/
│   │   │   └── 📁 [...nextauth]/
│   │   │       └── route.js     # NextAuth configuration
│   │   ├── 📁 buku/
│   │   │   └── route.js         # CRUD Buku API
│   │   ├── 📁 kategori/
│   │   │   └── route.js         # CRUD Kategori API
│   │   ├── 📁 kelas/
│   │   │   └── route.js         # CRUD Kelas API
│   │   ├── 📁 peminjaman/
│   │   │   └── route.js         # Peminjaman API
│   │   ├── 📁 siswa/
│   │   │   └── route.js         # CRUD Siswa API
│   │   └── 📁 test-db/
│   │       └── route.js         # Test koneksi database
│   ├── 📁 dashboard/
│   │   └── page.js              # Dashboard page (router)
│   ├── 📁 login/
│   │   └── page.js              # Login page
│   ├── favicon.ico              # Favicon
│   ├── globals.css              # Global styles
│   ├── layout.js                # Root layout (SessionProvider)
│   ├── page.js                  # Home page (redirect to login)
│   └── SessionProvider.js       # NextAuth session wrapper
├── 📁 components/               # React Components
│   ├── AdminDashboard.js        # Dashboard Admin/Petugas
│   └── SiswaDashboard.js        # Dashboard Siswa
├── 📁 lib/                      # Utilities
│   └── db.js                    # MySQL connection pool
└── middleware.js                # Route protection middleware
```

---

## 🔑 File Penting & Fungsinya

### 📄 Configuration Files

| File | Fungsi |
|------|--------|
| `.env.local` | **PENTING!** Konfigurasi database & NextAuth |
| `package.json` | Dependencies & npm scripts |
| `next.config.mjs` | Konfigurasi Next.js |
| `jsconfig.json` | Path aliases (@/) |
| `eslint.config.mjs` | Linting rules |
| `postcss.config.mjs` | Tailwind CSS config |

### 📄 Documentation Files

| File | Isi |
|------|-----|
| `README.md` | Overview project |
| `QUICK_START.md` | Panduan cepat 3 langkah |
| `INSTRUKSI_LENGKAP.md` | Instruksi detail lengkap |
| `SETUP.md` | Setup instructions |
| `CARA_PAKAI.txt` | Panduan text format |
| `FITUR_LENGKAP.md` | Daftar semua fitur |
| `STRUKTUR_PROJECT.md` | File ini |

### 📄 Database Files

| File | Fungsi |
|------|--------|
| `dbsql/db.sql` | Schema database & data awal |
| `src/lib/db.js` | Connection pool MySQL |

### 📄 Authentication Files

| File | Fungsi |
|------|--------|
| `src/app/api/auth/[...nextauth]/route.js` | NextAuth config |
| `src/app/SessionProvider.js` | Session wrapper |
| `src/middleware.js` | Route protection |
| `src/app/login/page.js` | Login UI |

### 📄 Dashboard Files

| File | Fungsi |
|------|--------|
| `src/app/dashboard/page.js` | Router dashboard |
| `src/components/AdminDashboard.js` | UI Admin/Petugas |
| `src/components/SiswaDashboard.js` | UI Siswa |

### 📄 API Routes

| Route | Method | Fungsi |
|-------|--------|--------|
| `/api/buku` | GET, POST, PUT, DELETE | CRUD Buku |
| `/api/siswa` | GET, POST, PUT, DELETE | CRUD Siswa |
| `/api/kategori` | GET, POST, PUT, DELETE | CRUD Kategori |
| `/api/kelas` | GET, POST, PUT, DELETE | CRUD Kelas |
| `/api/peminjaman` | GET, POST | Peminjaman |
| `/api/test-db` | GET | Test koneksi DB |
| `/api/auth/[...nextauth]` | GET, POST | Authentication |

---

## 🎯 Flow Aplikasi

### 1. User Access
```
Browser → http://localhost:3000
    ↓
src/app/page.js (redirect)
    ↓
src/app/login/page.js
```

### 2. Login Process
```
Login Form
    ↓
POST /api/auth/[...nextauth]
    ↓
Check credentials (src/lib/db.js)
    ↓
Create session (NextAuth)
    ↓
Redirect to /dashboard
```

### 3. Dashboard Access
```
/dashboard
    ↓
src/middleware.js (check auth)
    ↓
src/app/dashboard/page.js
    ↓
Check role:
    - Admin/Petugas → AdminDashboard.js
    - Siswa → SiswaDashboard.js
```

### 4. CRUD Operations (Admin)
```
AdminDashboard.js
    ↓
User action (Create/Read/Update/Delete)
    ↓
Fetch API (/api/buku, /api/siswa, etc.)
    ↓
src/lib/db.js (MySQL query)
    ↓
Response → Update UI
```

### 5. Peminjaman (Siswa)
```
SiswaDashboard.js
    ↓
Select books
    ↓
POST /api/peminjaman
    ↓
Transaction:
    - Insert peminjaman
    - Insert detail_peminjaman
    - Update stok buku
    ↓
Response → Update UI
```

---

## 🔐 Environment Variables

File: `.env.local`

```env
# Database Configuration
DB_HOST=127.0.0.1          # MySQL host
DB_PORT=3306               # MySQL port
DB_USER=root               # MySQL username
DB_PASSWORD=               # MySQL password (kosong default)
DB_NAME=eduread_tb         # Database name

# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key    # Secret key untuk JWT
NEXTAUTH_URL=http://localhost:3000 # Base URL aplikasi
```

---

## 📊 Database Tables

Lihat detail di `dbsql/db.sql`:

1. **users** - Data user (admin, petugas, siswa)
2. **siswa** - Data siswa
3. **kelas** - Data kelas
4. **buku** - Data buku
5. **kategori_buku** - Kategori buku
6. **peminjaman** - Data peminjaman
7. **detail_peminjaman** - Detail buku yang dipinjam
8. **pengembalian** - Data pengembalian
9. **riwayat_login** - Log login user

---

## 🚀 NPM Scripts

```bash
npm run dev      # Development server (port 3000)
npm run build    # Build production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 📦 Dependencies

### Production
- `next` - Framework React
- `react` & `react-dom` - React library
- `next-auth` - Authentication
- `mysql2` - MySQL driver
- `bcryptjs` - Password hashing (optional)

### Development
- `tailwindcss` - CSS framework
- `eslint` - Code linting
- `postcss` - CSS processing

---

## 🎨 Styling

- **Framework**: Tailwind CSS v4
- **File**: `src/app/globals.css`
- **Config**: `postcss.config.mjs`
- **Approach**: Utility-first CSS

---

## 🔒 Security Features

1. **Environment Variables** - Credentials tidak di-commit
2. **NextAuth** - Session-based authentication
3. **Middleware** - Protected routes
4. **Prepared Statements** - SQL injection prevention
5. **Role-based Access** - Admin vs Siswa

---

## 📝 Notes

- **Port Default**: 3000
- **Database**: MySQL (XAMPP/WAMP/MAMP)
- **Node Version**: 18+ recommended
- **Package Manager**: npm

---

**Happy Coding! 🚀**
