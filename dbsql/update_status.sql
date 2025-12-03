-- ============================================
-- UPDATE DATABASE UNTUK FITUR APPROVAL
-- Perpustakaan SMK Taruna Bhakti
-- ============================================

-- Jika tabel peminjaman sudah ada, update struktur status
ALTER TABLE peminjaman 
MODIFY COLUMN status ENUM('pending','approved','rejected','dipinjam','dikembalikan') 
DEFAULT 'pending';

-- Update data peminjaman yang sudah ada menjadi approved
-- (opsional, jika ada data lama)
UPDATE peminjaman 
SET status = 'approved' 
WHERE status = 'dipinjam';

-- Tampilkan hasil
SELECT 'Database berhasil diupdate!' as message;
SELECT * FROM peminjaman;
