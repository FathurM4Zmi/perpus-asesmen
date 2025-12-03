import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    let query = `
      SELECT p.*, u.username 
      FROM peminjaman p 
      LEFT JOIN users u ON p.id_user = u.id 
    `;
    
    if (userId) {
      query += ` WHERE p.id_user = ${userId}`;
    }
    
    query += ' ORDER BY p.id DESC';
    
    const [rows] = await pool.query(query);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const body = await request.json();
    const { id_user, buku } = body;
    
    const tanggalPinjam = new Date().toISOString().split('T')[0];
    const tanggalKembali = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    const [result] = await connection.query(
      'INSERT INTO peminjaman (id_user, tanggal_pinjam, tanggal_kembali, status) VALUES (?, ?, ?, ?)',
      [id_user, tanggalPinjam, tanggalKembali, 'pending']
    );
    
    const peminjamanId = result.insertId;
    
    for (const bukuId of buku) {
      await connection.query(
        'INSERT INTO detail_peminjaman (id_peminjaman, id_buku, jumlah) VALUES (?, ?, ?)',
        [peminjamanId, bukuId, 1]
      );
      
      // Kurangi stok sementara (akan dikembalikan jika ditolak)
      await connection.query(
        'UPDATE buku SET stok = stok - 1 WHERE id = ?',
        [bukuId]
      );
    }
    
    await connection.commit();
    return NextResponse.json({ success: true, id: peminjamanId });
  } catch (error) {
    await connection.rollback();
    return NextResponse.json({ error: error.message }, { status: 500 });
  } finally {
    connection.release();
  }
}
