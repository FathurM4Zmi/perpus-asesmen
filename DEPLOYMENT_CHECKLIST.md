# 🚀 Deployment Checklist

## ✅ Pre-Deployment

### 1. Code Quality
- [ ] Semua fitur sudah ditest
- [ ] Tidak ada console.log yang tidak perlu
- [ ] Tidak ada TODO comments
- [ ] Code sudah di-lint (npm run lint)
- [ ] Build berhasil (npm run build)

### 2. Security
- [ ] Password di-hash dengan bcrypt (PENTING!)
- [ ] Environment variables aman
- [ ] NEXTAUTH_SECRET diganti dengan random string
- [ ] SQL injection prevention sudah ada
- [ ] HTTPS enabled di production

### 3. Database
- [ ] Backup database production
- [ ] Migration script siap
- [ ] Index database sudah optimal
- [ ] Connection pool configured

### 4. Configuration
- [ ] .env.local untuk production
- [ ] NEXTAUTH_URL sesuai domain production
- [ ] Database credentials production
- [ ] Error logging configured

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended untuk Next.js)

#### Setup
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

#### Environment Variables di Vercel
```
DB_HOST=your-production-db-host
DB_PORT=3306
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=eduread_tb
NEXTAUTH_SECRET=your-production-secret
NEXTAUTH_URL=https://your-domain.vercel.app
```

#### Database Options untuk Vercel
1. **PlanetScale** (MySQL compatible, free tier)
2. **Railway** (MySQL hosting)
3. **AWS RDS** (Production grade)
4. **DigitalOcean Managed Database**

---

### Option 2: VPS (DigitalOcean, Linode, AWS EC2)

#### 1. Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MySQL
sudo apt install mysql-server -y

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

#### 2. Deploy Application
```bash
# Clone repository
git clone your-repo-url
cd projectpwd

# Install dependencies
npm install

# Build
npm run build

# Start with PM2
pm2 start npm --name "perpustakaan" -- start
pm2 save
pm2 startup
```

#### 3. Setup Nginx
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 4. SSL Certificate (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

### Option 3: Shared Hosting (cPanel)

#### Requirements
- Node.js support
- MySQL database
- SSH access (optional)

#### Steps
1. Upload files via FTP/File Manager
2. Create MySQL database via cPanel
3. Import db.sql via phpMyAdmin
4. Configure .env.local
5. Run `npm install` via SSH or Node.js app manager
6. Start application

---

## 🗄️ Database Migration

### Production Database Setup

```sql
-- 1. Create database
CREATE DATABASE eduread_tb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 2. Create user
CREATE USER 'perpus_user'@'%' IDENTIFIED BY 'strong_password_here';

-- 3. Grant privileges
GRANT ALL PRIVILEGES ON eduread_tb.* TO 'perpus_user'@'%';
FLUSH PRIVILEGES;

-- 4. Import schema
-- Use phpMyAdmin or:
mysql -u perpus_user -p eduread_tb < dbsql/db.sql
```

### Update Passwords (IMPORTANT!)

```sql
-- Hash passwords dengan bcrypt sebelum production!
-- Jangan gunakan plain text password!

-- Contoh update (setelah implement bcrypt):
UPDATE users SET password = '$2a$10$hashed_password_here' WHERE username = 'admin1';
```

---

## 🔒 Security Hardening

### 1. Environment Variables
```bash
# Generate secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Use in .env.local
NEXTAUTH_SECRET=generated_secret_here
```

### 2. Database Security
```sql
-- Remove default test accounts in production
DELETE FROM users WHERE username IN ('admin1', 'petugas1', 'siswa1');

-- Create new secure accounts
INSERT INTO users (username, password, role) VALUES
('admin', '$2a$10$hashed_password', 'admin');
```

### 3. Firewall Rules
```bash
# Allow only necessary ports
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw allow 3306  # MySQL (only from localhost)
sudo ufw enable
```

---

## 📊 Monitoring & Logging

### 1. Application Monitoring
```bash
# PM2 monitoring
pm2 monit

# View logs
pm2 logs perpustakaan

# Restart on crash
pm2 restart perpustakaan
```

### 2. Database Monitoring
```sql
-- Check connections
SHOW PROCESSLIST;

-- Check table sizes
SELECT 
    table_name,
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS "Size (MB)"
FROM information_schema.TABLES
WHERE table_schema = "eduread_tb";
```

### 3. Error Logging
```javascript
// Add to next.config.mjs
module.exports = {
  // ... other config
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/api/:path*',
          destination: '/api/:path*',
        },
      ],
    }
  },
}
```

---

## 🔄 Backup Strategy

### 1. Database Backup
```bash
# Daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u perpus_user -p eduread_tb > backup_$DATE.sql
gzip backup_$DATE.sql

# Keep only last 7 days
find . -name "backup_*.sql.gz" -mtime +7 -delete
```

### 2. Application Backup
```bash
# Backup application files
tar -czf app_backup_$(date +%Y%m%d).tar.gz /path/to/projectpwd

# Backup to remote server
rsync -avz /path/to/projectpwd user@backup-server:/backups/
```

### 3. Automated Backup (Cron)
```bash
# Edit crontab
crontab -e

# Add daily backup at 2 AM
0 2 * * * /path/to/backup_script.sh
```

---

## 🧪 Post-Deployment Testing

### 1. Functionality Tests
- [ ] Login dengan semua role
- [ ] CRUD operations berfungsi
- [ ] Peminjaman buku berhasil
- [ ] Stok update dengan benar
- [ ] Logout berfungsi

### 2. Performance Tests
- [ ] Page load time < 3 detik
- [ ] API response time < 500ms
- [ ] Database query optimization
- [ ] No memory leaks

### 3. Security Tests
- [ ] SQL injection test
- [ ] XSS test
- [ ] CSRF protection
- [ ] Session hijacking prevention
- [ ] Brute force protection

---

## 📈 Performance Optimization

### 1. Database Optimization
```sql
-- Add indexes
CREATE INDEX idx_buku_kategori ON buku(id_kategori);
CREATE INDEX idx_siswa_kelas ON siswa(id_kelas);
CREATE INDEX idx_peminjaman_user ON peminjaman(id_user);
CREATE INDEX idx_peminjaman_status ON peminjaman(status);

-- Analyze tables
ANALYZE TABLE buku, siswa, peminjaman;
```

### 2. Next.js Optimization
```javascript
// next.config.mjs
module.exports = {
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  
  images: {
    domains: ['your-domain.com'],
    formats: ['image/webp'],
  },
}
```

### 3. Caching Strategy
```javascript
// Add to API routes
export async function GET() {
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120'
    }
  });
}
```

---

## 🚨 Rollback Plan

### If Deployment Fails

1. **Revert Code**
```bash
git revert HEAD
git push origin main
vercel --prod  # or your deployment command
```

2. **Restore Database**
```bash
mysql -u perpus_user -p eduread_tb < backup_latest.sql
```

3. **Check Logs**
```bash
pm2 logs perpustakaan --lines 100
tail -f /var/log/nginx/error.log
```

---

## ✅ Final Checklist

### Before Going Live
- [ ] All tests passed
- [ ] Database backed up
- [ ] Environment variables set
- [ ] SSL certificate installed
- [ ] Monitoring configured
- [ ] Backup strategy in place
- [ ] Documentation updated
- [ ] Team notified

### After Going Live
- [ ] Monitor logs for errors
- [ ] Check performance metrics
- [ ] Test all critical features
- [ ] Verify backup is working
- [ ] Update DNS if needed
- [ ] Announce to users

---

## 📞 Emergency Contacts

**Developer**: [Your Name]  
**DevOps**: [DevOps Contact]  
**Database Admin**: [DBA Contact]  
**Hosting Support**: [Hosting Provider]

---

## 📝 Deployment Log

| Date | Version | Changes | Deployed By | Status |
|------|---------|---------|-------------|--------|
| 2024-12-03 | 1.0.0 | Initial release | [Name] | ✅ Success |

---

**Good luck with your deployment! 🚀**
