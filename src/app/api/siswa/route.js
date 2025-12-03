import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query(`
      SELECT s.*, k.nama_kelas 
      FROM siswa s 
      LEFT JOIN kelas k ON s.id_kelas = k.id 
      ORDER BY s.id DESC
    `);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { nis, nama, id_kelas } = body;
    
    const [result] = await pool.query(
      'INSERT INTO siswa (nis, nama, id_kelas) VALUES (?, ?, ?)',
      [nis, nama, id_kelas]
    );
    
    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();
    const { nis, nama, id_kelas } = body;
    
    await pool.query(
      'UPDATE siswa SET nis=?, nama=?, id_kelas=? WHERE id=?',
      [nis, nama, id_kelas, id]
    );
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    await pool.query('DELETE FROM siswa WHERE id=?', [id]);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
