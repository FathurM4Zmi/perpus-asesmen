-- use eduread_tb;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    password VARCHAR(255),
    role ENUM('admin','petugas','siswa'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- -- -- -- -- TABLE KELAS -- -- -- -- -- 

CREATE TABLE kelas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_kelas VARCHAR(50)
);

-- -- -- -- -- TABLE SISWA -- -- -- -- -- 


CREATE TABLE siswa (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nis VARCHAR(20) UNIQUE,
    nama VARCHAR(100),
    id_kelas INT,
    FOREIGN KEY (id_kelas) REFERENCES kelas(id)
);


-- -- -- -- -- TABLE KATEGORI BUKU -- -- -- -- -- 

CREATE TABLE kategori_buku (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(100)
);

-- -- -- -- -- TABLE BUKU -- -- -- -- -- 

CREATE TABLE buku (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255),
    penulis VARCHAR(150),
    penerbit VARCHAR(150),
    tahun INT,
    stok INT,
    id_kategori INT,
    FOREIGN KEY (id_kategori) REFERENCES kategori_buku(id)
);

-- -- -- -- -- TABLE PEMINJAMAN -- -- -- -- -- 

CREATE TABLE peminjaman (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT,
    tanggal_pinjam DATE,
    tanggal_kembali DATE,
    status ENUM('pending','approved','rejected','dipinjam','dikembalikan') DEFAULT 'pending',
    FOREIGN KEY (id_user) REFERENCES users(id)
);

-- -- -- -- -- DETAIL PEMINJAMAN -- -- -- -- -- 

CREATE TABLE detail_peminjaman (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_peminjaman INT,
    id_buku INT,
    jumlah INT,
    FOREIGN KEY (id_peminjaman) REFERENCES peminjaman(id),
    FOREIGN KEY (id_buku) REFERENCES buku(id)
);

-- -- -- -- -- TABEL PENGEMBALIAN -- -- -- -- -- 

CREATE TABLE pengembalian (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_peminjaman INT,
    tanggal_pengembalian DATE,
    denda INT,
    FOREIGN KEY (id_peminjaman) REFERENCES peminjaman(id)
);

-- -- -- -- -- TABEL RIWAYAT LOGIN -- -- -- -- -- 

CREATE TABLE riwayat_login (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT,
    waktu_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    device VARCHAR(100),
    FOREIGN KEY (id_user) REFERENCES users(id)
);

-- -- -- -- -- MASTER DATA -- -- -- -- -- 
-- USERS

INSERT INTO users (username, password, role) VALUES
('admin1','admin123','admin'),
('petugas1','petugas123','petugas'),
('siswa1','siswa123','siswa');

-- KELAS
INSERT INTO kelas (nama_kelas) VALUES
('X RPL 1'), ('X RPL 2'), ('XI RPL 1'), ('XI RPL 2');

-- SISWA
INSERT INTO siswa (nis, nama, id_kelas) VALUES
('112233','Firdaus',1),
('112244','Budi Setiawan',2),
('112255','Siti Aulia',3);

-- KATEGORI BUKU
INSERT INTO kategori_buku (nama_kategori) VALUES
('Novel'),('Teknologi'),('Pelajaran'),('Referensi');

-- BUKU
INSERT INTO buku (judul, penulis, penerbit, tahun, stok, id_kategori) VALUES
('Pemrograman Web Dasar','Dwi Santoso','Andi Offset',2020,10,2),
('Algoritma & Struktur Data','Rina Wijaya','Erlangga',2019,7,3),
('Laskar Pelangi','Andrea Hirata','Bentang Pustaka',2005,5,1);

SELECT siswa.nama, kelas.nama_kelas, users.username
FROM siswa
JOIN kelas ON siswa.id_kelas = kelas.id
JOIN users ON users.username = siswa.nis;

SELECT p.id, u.username, b.judul, d.jumlah
FROM detail_peminjaman d
JOIN peminjaman p ON d.id_peminjaman = p.id
JOIN buku b ON d.id_buku = b.id
JOIN users u ON u.id = p.id_user;

CREATE VIEW view_buku_kategori AS
SELECT b.judul, b.penulis, b.stok, k.nama_kategori
FROM buku b
JOIN kategori_buku k ON b.id_kategori = k.id;













 

