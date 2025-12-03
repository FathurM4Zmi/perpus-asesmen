import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM buku ORDER BY id DESC');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { judul, penulis, penerbit, tahun, stok, id_kategori } = body;
    
    const [result] = await pool.query(
      'INSERT INTO buku (judul, penulis, penerbit, tahun, stok, id_kategori) VALUES (?, ?, ?, ?, ?, ?)',
      [judul, penulis, penerbit, tahun, stok, id_kategori]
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
    const { judul, penulis, penerbit, tahun, stok, id_kategori } = body;
    
    await pool.query(
      'UPDATE buku SET judul=?, penulis=?, penerbit=?, tahun=?, stok=?, id_kategori=? WHERE id=?',
      [judul, penulis, penerbit, tahun, stok, id_kategori, id]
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
    
    await pool.query('DELETE FROM buku WHERE id=?', [id]);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
