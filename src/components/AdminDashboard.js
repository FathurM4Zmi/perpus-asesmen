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
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">{editId ? '✏️ Edit' : ' Tambah'} Buku</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Judul Buku</label>
                  <input
                    type="text"
                    placeholder="Masukkan judul buku"
                    value={form.judul || ''}
                    onChange={(e) => setForm({...form, judul: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Penulis</label>
                  <input
                    type="text"
                    placeholder="Nama penulis"
                    value={form.penulis || ''}
                    onChange={(e) => setForm({...form, penulis: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Penerbit</label>
                  <input
                    type="text"
                    placeholder="Nama penerbit"
                    value={form.penerbit || ''}
                    onChange={(e) => setForm({...form, penerbit: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tahun Terbit</label>
                  <input
                    type="number"
                    placeholder="2024"
                    value={form.tahun || ''}
                    onChange={(e) => setForm({...form, tahun: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stok</label>
                  <input
                    type="number"
                    placeholder="Jumlah stok"
                    value={form.stok || ''}
                    onChange={(e) => setForm({...form, stok: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                  <select
                    value={form.id_kategori || ''}
                    onChange={(e) => setForm({...form, id_kategori: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  >
                    <option value="">Pilih Kategori</option>
                    {kategoriBuku.map(k => (
                      <option key={k.id} value={k.id}>{k.nama_kategori}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition shadow-md">
                  {editId ? '💾 Update' : ' Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition">
                    ✖️ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        );
      
      case 'siswa':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">{editId ? '✏️ Edit' : 'Tambah'} Siswa</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">NIS</label>
                  <input
                    type="text"
                    placeholder="Nomor Induk Siswa"
                    value={form.nis || ''}
                    onChange={(e) => setForm({...form, nis: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="Nama siswa"
                    value={form.nama || ''}
                    onChange={(e) => setForm({...form, nama: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kelas</label>
                  <select
                    value={form.id_kelas || ''}
                    onChange={(e) => setForm({...form, id_kelas: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  >
                    <option value="">Pilih Kelas</option>
                    {kelas.map(k => (
                      <option key={k.id} value={k.id}>{k.nama_kelas}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition shadow-md">
                  {editId ? '💾 Update' : 'Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition">
                    ✖️ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        );

      case 'kategori':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">{editId ? '✏️ Edit' : 'Tambah'} Kategori</h3>
            <form onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Kategori</label>
                <input
                  type="text"
                  placeholder="Contoh: Novel, Teknologi, Pelajaran"
                  value={form.nama_kategori || ''}
                  onChange={(e) => setForm({...form, nama_kategori: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
              <div className="mt-6 flex gap-3">
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition shadow-md">
                  {editId ? '💾 Update' : 'Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition">
                    ✖️ Batal
                  </button>
                )}
              </div>
            </form>
          </div>
        );

      case 'kelas':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">{editId ? '✏️ Edit' : 'Tambah'} Kelas</h3>
            <form onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Kelas</label>
                <input
                  type="text"
                  placeholder="Contoh: X RPL 1, XI TKJ 2"
                  value={form.nama_kelas || ''}
                  onChange={(e) => setForm({...form, nama_kelas: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>
              <div className="mt-6 flex gap-3">
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition shadow-md">
                  {editId ? '💾 Update' : 'Tambah'}
                </button>
                {editId && (
                  <button type="button" onClick={() => { setForm({}); setEditId(null); }} className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition">
                    ✖️ Batal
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
    
    if (data.length === 0) return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="text-6xl mb-4">📭</div>
        <p className="text-gray-500 text-lg">Tidak ada data</p>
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Navbar */}
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                📚
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Perpustakaan Digital</h1>
                <p className="text-xs text-gray-500">SMK Taruna Bhakti</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">{session?.user?.username}</p>
                <p className="text-xs text-gray-500 capitalize">{session?.user?.role}</p>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition shadow-sm text-sm font-medium"
              >
                 Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        {/* Modern Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'buku', label: 'Buku',},
            { id: 'siswa', label: 'Siswa',},
            { id: 'kategori', label: 'Kategori',},
            { id: 'kelas', label: 'Kelas', },
            { id: 'peminjaman', label: ' Peminjaman',}
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-medium transition whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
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
