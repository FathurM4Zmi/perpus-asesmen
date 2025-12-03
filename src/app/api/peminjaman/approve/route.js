import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request) {
  const connection = await pool.getConnection();
  
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    await connection.beginTransaction();
    
    // Update status peminjaman menjadi approved
    await connection.query(
      'UPDATE peminjaman SET status = ? WHERE id = ?',
      ['approved', id]
    );
    
    await connection.commit();
    
    return NextResponse.json({ success: true, message: 'Peminjaman disetujui' });
  } catch (error) {
    await connection.rollback();
    return NextResponse.json({ error: error.message }, { status: 500 });
  } finally {
    connection.release();
  }
}
