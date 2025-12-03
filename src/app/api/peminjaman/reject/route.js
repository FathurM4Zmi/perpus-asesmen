import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request) {
  const connection = await pool.getConnection();
  
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    await connection.beginTransaction();
    
    // Get detail peminjaman untuk restore stok
    const [details] = await connection.query(
      'SELECT id_buku, jumlah FROM detail_peminjaman WHERE id_peminjaman = ?',
      [id]
    );
    
    // Restore stok buku
    for (const detail of details) {
      await connection.query(
        'UPDATE buku SET stok = stok + ? WHERE id = ?',
        [detail.jumlah, detail.id_buku]
      );
    }
    
    // Update status peminjaman menjadi rejected
    await connection.query(
      'UPDATE peminjaman SET status = ? WHERE id = ?',
      ['rejected', id]
    );
    
    await connection.commit();
    
    return NextResponse.json({ success: true, message: 'Peminjaman ditolak dan stok dikembalikan' });
  } catch (error) {
    await connection.rollback();
    return NextResponse.json({ error: error.message }, { status: 500 });
  } finally {
    connection.release();
  }
}
