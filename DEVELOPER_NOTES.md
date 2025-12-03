# 👨‍💻 Developer Notes

## 🎯 Project Overview

**Nama Project**: Sistem Perpustakaan SMK Taruna Bhakti  
**Tech Stack**: Next.js 15 + MySQL + NextAuth  
**Status**: ✅ Production Ready (dengan konfigurasi tambahan)

---

## 🏗️ Architecture

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **State Management**: React Hooks (useState, useEffect)
- **Session**: NextAuth.js (JWT strategy)

### Backend
- **API**: Next.js API Routes (RESTful)
- **Database**: MySQL (connection pooling)
- **ORM**: Raw SQL dengan mysql2
- **Authentication**: NextAuth.js + Credentials Provider

---

## 🔧 Development Setup

```bash
# Clone/Download project
cd projectpwd

# Install dependencies
npm install

# Setup database
# 1. Create database: eduread_tb
# 2. Import: dbsql/db.sql

# Configure environment
# Edit .env.local with your MySQL credentials

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

---

## 📁 Key Files to Know

### Core Configuration
- `.env.local` - Database & auth config
- `src/lib/db.js` - MySQL connection pool
- `src/middleware.js` - Route protection
- `src/app/api/auth/[...nextauth]/route.js` - Auth config

### Main Components
- `src/components/AdminDashboard.js` - Admin UI (CRUD operations)
- `src/components/SiswaDashboard.js` - Student UI (borrowing)

### API Endpoints
All in `src/app/api/`:
- `buku/route.js` - Books CRUD
- `siswa/route.js` - Students CRUD
- `kategori/route.js` - Categories CRUD
- `kelas/route.js` - Classes CRUD
- `peminjaman/route.js` - Borrowing operations

---

## 🔐 Authentication Flow

```javascript
// Login
POST /api/auth/signin
→ Credentials validation
→ JWT token creation
→ Session storage

// Protected Route
Request → Middleware → Check session → Allow/Deny

// Logout
signOut() → Clear session → Redirect to login
```

---

## 🗄️ Database Schema

### Key Relationships
```
users (1) ←→ (N) peminjaman
siswa (N) ←→ (1) kelas
buku (N) ←→ (1) kategori_buku
peminjaman (1) ←→ (N) detail_peminjaman
detail_peminjaman (N) ←→ (1) buku
```

### Important Queries

**Get books with category:**
```sql
SELECT b.*, k.nama_kategori 
FROM buku b 
LEFT JOIN kategori_buku k ON b.id_kategori = k.id
```

**Get students with class:**
```sql
SELECT s.*, k.nama_kelas 
FROM siswa s 
LEFT JOIN kelas k ON s.id_kelas = k.id
```

**Get borrowing with user:**
```sql
SELECT p.*, u.username 
FROM peminjaman p 
LEFT JOIN users u ON p.id_user = u.id
```

---

## 🎨 UI Components Pattern

### Admin Dashboard Pattern
```javascript
// State management
const [data, setData] = useState([]);
const [form, setForm] = useState({});
const [editId, setEditId] = useState(null);

// CRUD operations
fetchData() → GET /api/endpoint
handleSubmit() → POST/PUT /api/endpoint
handleDelete() → DELETE /api/endpoint
handleEdit() → Set form & editId

// Render
renderForm() → Form with edit mode
renderTable() → Data table with actions
```

### Student Dashboard Pattern
```javascript
// State
const [buku, setBuku] = useState([]);
const [selectedBuku, setSelectedBuku] = useState([]);

// Operations
fetchBuku() → GET /api/buku
toggleBuku() → Add/remove from selection
handlePinjam() → POST /api/peminjaman with transaction
```

---

## 🔄 API Response Format

### Success Response
```json
{
  "success": true,
  "id": 123,
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

### Data Response
```json
[
  { "id": 1, "field": "value" },
  { "id": 2, "field": "value" }
]
```

---

## 🚀 Performance Considerations

### Database
- ✅ Connection pooling (max 10 connections)
- ✅ Prepared statements (SQL injection prevention)
- ✅ Indexed primary keys
- ✅ Foreign key constraints

### Frontend
- ✅ Client-side rendering for dynamic content
- ✅ Server-side rendering for static pages
- ✅ Lazy loading with useEffect
- ✅ Optimistic UI updates

### API
- ✅ RESTful design
- ✅ Error handling with try-catch
- ✅ Transaction support for complex operations
- ✅ Proper HTTP status codes

---

## 🐛 Common Issues & Solutions

### Issue: Database connection error
**Solution:**
```javascript
// Check .env.local
DB_HOST=127.0.0.1  // Not 'localhost'
DB_PORT=3306
DB_USER=root
DB_PASSWORD=       // Empty if no password

// Test connection
curl http://localhost:3000/api/test-db
```

### Issue: NextAuth session not working
**Solution:**
```javascript
// Ensure NEXTAUTH_SECRET is set
NEXTAUTH_SECRET=your-secret-key

// Wrap app with SessionProvider
// Already done in src/app/layout.js
```

### Issue: CORS errors
**Solution:**
```javascript
// Next.js handles CORS automatically
// If needed, add to next.config.mjs:
async headers() {
  return [
    {
      source: '/api/:path*',
      headers: [
        { key: 'Access-Control-Allow-Origin', value: '*' }
      ]
    }
  ]
}
```

---

## 🔒 Security Checklist

- [x] Environment variables for credentials
- [x] SQL injection prevention (prepared statements)
- [x] Session-based authentication
- [x] Protected routes with middleware
- [x] Role-based access control
- [ ] Password hashing (currently plain text - IMPROVE THIS!)
- [ ] HTTPS in production
- [ ] Rate limiting
- [ ] Input sanitization
- [ ] CSRF protection

---

## 📈 Future Improvements

### High Priority
1. **Password Hashing**: Implement bcrypt for user passwords
2. **Pengembalian Feature**: Add return book functionality
3. **Denda Calculation**: Auto-calculate late fees
4. **Search & Filter**: Add search for books and students

### Medium Priority
5. **Pagination**: For large datasets
6. **Export Data**: PDF/Excel reports
7. **Email Notifications**: Reminder for return dates
8. **Book Cover Images**: Upload and display

### Low Priority
9. **Dark Mode**: Theme toggle
10. **Statistics Dashboard**: Charts and graphs
11. **Barcode Scanner**: For book checkout
12. **Mobile App**: React Native version

---

## 🧪 Testing

### Manual Testing Checklist

**Authentication:**
- [ ] Login with admin account
- [ ] Login with student account
- [ ] Logout functionality
- [ ] Protected route access

**Admin CRUD:**
- [ ] Create book
- [ ] Edit book
- [ ] Delete book
- [ ] Create student
- [ ] Edit student
- [ ] Delete student

**Student Features:**
- [ ] View books
- [ ] Select multiple books
- [ ] Borrow books
- [ ] View borrowing history

**Database:**
- [ ] Stock decreases after borrow
- [ ] Transaction rollback on error
- [ ] Foreign key constraints work

---

## 📚 Code Style Guide

### Naming Conventions
```javascript
// Components: PascalCase
AdminDashboard.js
SiswaDashboard.js

// Functions: camelCase
fetchData()
handleSubmit()

// Constants: UPPER_SNAKE_CASE
const MAX_BOOKS = 5;

// Database fields: snake_case
id_user, nama_kelas, tanggal_pinjam
```

### File Organization
```javascript
// 1. Imports
import { useState } from 'react';

// 2. Component
export default function Component() {
  // 3. State
  const [data, setData] = useState([]);
  
  // 4. Effects
  useEffect(() => {}, []);
  
  // 5. Handlers
  const handleClick = () => {};
  
  // 6. Render helpers
  const renderTable = () => {};
  
  // 7. Return JSX
  return <div>...</div>;
}
```

---

## 🤝 Contributing

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/nama-fitur

# Make changes
git add .
git commit -m "feat: deskripsi fitur"

# Push
git push origin feature/nama-fitur

# Create Pull Request
```

### Commit Message Format
```
feat: add new feature
fix: bug fix
docs: documentation update
style: code style changes
refactor: code refactoring
test: add tests
chore: maintenance tasks
```

---

## 📞 Support & Contact

**Developer**: [Your Name]  
**Email**: [Your Email]  
**Repository**: [GitHub URL]

---

## 📄 License

MIT License - Feel free to use and modify

---

**Last Updated**: December 2024  
**Version**: 1.0.0  
**Status**: ✅ Stable

---

**Happy Coding! 🚀**
