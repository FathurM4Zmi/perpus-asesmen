'use client';
import { useState, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState('buku');
  const [data, setData] = useState([]);
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [kategoriBuku, setKategoriBuku] = useState([]);
  const [kelas, setKelas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    fetchData();
    if (activeTab === 'buku') fetchKategoriBuku();
    if (activeTab === 'siswa') fetchKelas();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/${activeTab}`);
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const fetchKategoriBuku = async () => {
    const res = await fetch('/api/kategori');
    const result = await res.json();
    setKategoriBuku(result);
  };

  const fetchKelas = async () => {
    const res = await fetch('/api/kelas');
    const result = await res.json();
    setKelas(result);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `/api/${activeTab}?id=${editId}` : `/api/${activeTab}`;
    
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    setForm({});
    setEditId(null);
    fetchData();
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus?')) {
      await fetch(`/api/${activeTab}?id=${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  const handleApprovePeminjaman = async (id) => {
    try {
      await fetch(`/api/peminjaman/approve?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });
      fetchData();
      alert('Peminjaman disetujui!');
    } catch (error) {
      alert('Gagal menyetujui peminjaman');
    }
  };

  const handleRejectPeminjaman = async (id) => {
    if (confirm('Yakin ingin menolak peminjaman ini?')) {
      try {
        await fetch(`/api/peminjaman/reject?id=${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' }
        });
        fetchData();
        alert('Peminjaman ditolak!');
      } catch (error) {
        alert('Gagal menolak peminjaman');
      }
    }
  };

  const renderForm = () => {
    switch(activeTab) {
      case 'buku':
        return (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-amber-200 p-8 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full opacity-50"></div>
            <h3 className="text-3xl font-serif font-bold mb-6 text-amber-900 flex items-center gap-3 relative z-10">
              <span>{editId ? '✏️' : '➕'}</span>
              <span>{editId ? 'Edit' : 'Tambah'} Buku</span>
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">📖 Judul Buku</label>
                  <input
                    type="text"
                    placeholder="Masukkan judul buku"
                    value={form.judul || ''}
                    onChange={(e) => setForm({...form, judul: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">✍️ Penulis</label>
                  <input
                    type="text"
                    placeholder="Nama penulis"
                    value={form.penulis || ''}
                    onChange={(e) => setForm({...form, penulis: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">🏢 Penerbit</label>
                  <input
                    type="text"
                    placeholder="Nama penerbit"
                    value={form.penerbit || ''}
                    onChange={(e) => setForm({...form, penerbit: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">📅 Tahun Terbit</label>
                  <input
                    type="number"
                    placeholder="2024"
                    value={form.tahun || ''}
                    onChange={(e) => setForm({...form, tahun: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">📦 Stok</label>
                  <input
                    type="number"
                    placeholder="Jumlah stok"
                    value={form.stok || ''}
                    onChange={(e) => setForm({...form, stok: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">🏷️ Kategori</label>
                  <select
                    value={form.id_kategori || ''}
                    onChange={(e) => setForm({...form, id_kategori: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900"
                    required
                  >
                    <option value="">Pilih Kategori</option>
                    {kategoriBuku.map(k => (
                      <option key={k.id} value={k.id}>{k.nama_kategori}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex gap-3 relative z-10">
                <button type="submit" className="px-8 py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl font-serif font-bold transform hover:-translate-y-0.5">
                  {editId ? '💾 Update' : '➕ Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-8 py-3.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all shadow-md font-serif font-semibold">
                    ✖ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        );
      
      case 'siswa':
        return (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-amber-200 p-8 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full opacity-50"></div>
            <h3 className="text-3xl font-serif font-bold mb-6 text-amber-900 flex items-center gap-3 relative z-10">
              <span>{editId ? '✏️' : '➕'}</span>
              <span>{editId ? 'Edit' : 'Tambah'} Siswa</span>
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">🎓 NIS</label>
                  <input
                    type="text"
                    placeholder="Nomor Induk Siswa"
                    value={form.nis || ''}
                    onChange={(e) => setForm({...form, nis: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">👤 Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="Nama siswa"
                    value={form.nama || ''}
                    onChange={(e) => setForm({...form, nama: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">🏫 Kelas</label>
                  <select
                    value={form.id_kelas || ''}
                    onChange={(e) => setForm({...form, id_kelas: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900"
                    required
                  >
                    <option value="">Pilih Kelas</option>
                    {kelas.map(k => (
                      <option key={k.id} value={k.id}>{k.nama_kelas}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex gap-3 relative z-10">
                <button type="submit" className="px-8 py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl font-serif font-bold transform hover:-translate-y-0.5">
                  {editId ? '💾 Update' : '➕ Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-8 py-3.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all shadow-md font-serif font-semibold">
                    ✖ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        );

      case 'kategori':
        return (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-amber-200 p-8 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full opacity-50"></div>
            <h3 className="text-3xl font-serif font-bold mb-6 text-amber-900 flex items-center gap-3 relative z-10">
              <span>{editId ? '✏️' : '➕'}</span>
              <span>{editId ? 'Edit' : 'Tambah'} Kategori</span>
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="relative z-10">
                <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">🏷️ Nama Kategori</label>
                <input
                  type="text"
                  placeholder="Contoh: Novel, Teknologi, Pelajaran"
                  value={form.nama_kategori || ''}
                  onChange={(e) => setForm({...form, nama_kategori: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                  required
                />
              </div>
              <div className="mt-6 flex gap-3 relative z-10">
                <button type="submit" className="px-8 py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl font-serif font-bold transform hover:-translate-y-0.5">
                  {editId ? '💾 Update' : '➕ Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-8 py-3.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all shadow-md font-serif font-semibold">
                    ✖ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        );

      case 'kelas':
        return (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-amber-200 p-8 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full opacity-50"></div>
            <h3 className="text-3xl font-serif font-bold mb-6 text-amber-900 flex items-center gap-3 relative z-10">
              <span>{editId ? '✏️' : '➕'}</span>
              <span>{editId ? 'Edit' : 'Tambah'} Kelas</span>
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="relative z-10">
                <label className="block text-sm font-serif font-semibold text-amber-900 mb-2">🏫 Nama Kelas</label>
                <input
                  type="text"
                  placeholder="Contoh: X RPL 1, XI TKJ 2"
                  value={form.nama_kelas || ''}
                  onChange={(e) => setForm({...form, nama_kelas: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                  required
                />
              </div>
              <div className="mt-6 flex gap-3 relative z-10">
                <button type="submit" className="px-8 py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl font-serif font-bold transform hover:-translate-y-0.5">
                  {editId ? '💾 Update' : '➕ Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-8 py-3.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all shadow-md font-serif font-semibold">
                    ✖ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        );
    }
  };

  const renderTable = () => {
    if (loading) return (
      <div className="flex justify-center items-center py-16">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-600"></div>
      </div>
    );
    
    if (data.length === 0) return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-amber-200 p-12 text-center">
        <div className="text-7xl mb-4">📭</div>
        <p className="text-amber-800 text-xl font-serif font-bold">Tidak ada data</p>
        <p className="text-amber-600 text-sm italic mt-2">Tambahkan data baru menggunakan form di atas</p>
      </div>
    );

    if (activeTab === 'peminjaman') {
      return (
        <div className="grid gap-4">
          {data.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-lg font-semibold text-gray-800">#{item.id}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      item.status === 'approved' ? 'bg-green-100 text-green-800' :
                      item.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {item.status === 'pending' ? '⏳ Menunggu' : 
                       item.status === 'approved' ? '✅ Disetujui' :
                       item.status === 'rejected' ? '❌ Ditolak' :
                       item.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Peminjam</p>
                      <p className="font-medium text-gray-800">{item.username}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Tanggal Pinjam</p>
                      <p className="font-medium text-gray-800">{item.tanggal_pinjam}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Tanggal Kembali</p>
                      <p className="font-medium text-gray-800">{item.tanggal_kembali}</p>
                    </div>
                  </div>
                </div>
                {item.status === 'pending' && (
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleApprovePeminjaman(item.id)}
                      className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition shadow-sm"
                    >
                      ✓ Setujui
                    </button>
                    <button
                      onClick={() => handleRejectPeminjaman(item.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition shadow-sm"
                    >
                      ✗ Tolak
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                {Object.keys(data[0]).map(key => (
                  <th key={key} className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    {key}
                  </th>
                ))}
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition">
                  {Object.values(item).map((val, i) => (
                    <td key={i} className="px-6 py-4 text-sm text-gray-800">{val}</td>
                  ))}
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition shadow-sm"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition shadow-sm"
                      >
                        🗑️  Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute top-20 left-10 animate-float">
          <div className="text-9xl">📚</div>
        </div>
        <div className="absolute top-60 right-20 animate-float-delayed">
          <div className="text-8xl">📖</div>
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float-slow">
          <div className="text-7xl">✒️</div>
        </div>
        <div className="absolute bottom-20 right-1/3 animate-float">
          <div className="text-8xl">📜</div>
        </div>
      </div>

      {/* Elegant Navbar */}
      <nav className="bg-white/90 backdrop-blur-md border-b-2 border-amber-200 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg animate-pulse-slow">
                📚
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold text-amber-900">Perpustakaan Digital</h1>
                <p className="text-xs text-amber-700 italic">SMK Taruna Bhakti • Panel Administrasi</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right px-4 py-2 bg-amber-50 rounded-xl border-2 border-amber-200">
                <p className="text-sm font-semibold text-amber-900">{session?.user?.username}</p>
                <p className="text-xs text-amber-700 capitalize flex items-center gap-1">
                  <span>{session?.user?.role === 'admin' ? '👑' : '📋'}</span>
                  <span>{session?.user?.role}</span>
                </p>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg font-medium text-sm transform hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-2">
                  <span>🚪</span>
                  <span>Keluar</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8 relative z-10">
        {/* Welcome Banner */}
        <div className={`bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-2xl p-8 mb-8 shadow-xl border-2 border-amber-300 relative overflow-hidden transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold text-white mb-2 flex items-center gap-3">
              <span>{session?.user?.role === 'admin' ? '👑' : '📋'}</span>
              <span>Selamat Datang, {session?.user?.username}!</span>
            </h2>
            <p className="text-amber-100 italic text-lg">
              "Mengelola perpustakaan adalah mengelola masa depan bangsa"
            </p>
          </div>
        </div>

        {/* Elegant Tabs */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'buku', label: '📚 Buku', icon: '📚'},
            { id: 'siswa', label: '🎓 Siswa', icon: '🎓'},
            { id: 'kategori', label: '🏷️ Kategori', icon: '🏷️'},
            { id: 'kelas', label: '🏫 Kelas', icon: '🏫'},
            { id: 'peminjaman', label: '📋 Peminjaman', icon: '📋'}
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3.5 rounded-xl font-serif font-semibold transition-all whitespace-nowrap shadow-md transform hover:-translate-y-0.5 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg scale-105'
                  : 'bg-white/90 backdrop-blur-sm text-amber-900 hover:bg-white border-2 border-amber-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab !== 'peminjaman' && renderForm()}
        {renderTable()}
      </div>
    </div>
  );
}
