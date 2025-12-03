'use client';
import { useState, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';

export default function SiswaDashboard() {
  const { data: session } = useSession();
  const [buku, setBuku] = useState([]);
  const [peminjaman, setPeminjaman] = useState([]);
  const [selectedBuku, setSelectedBuku] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBuku();
    fetchPeminjaman();
  }, []);

  const fetchBuku = async () => {
    const res = await fetch('/api/buku');
    const data = await res.json();
    setBuku(data);
  };

  const fetchPeminjaman = async () => {
    const res = await fetch(`/api/peminjaman?userId=${session?.user?.id}`);
    const data = await res.json();
    setPeminjaman(data);
  };

  const handlePinjam = async () => {
    if (selectedBuku.length === 0) {
      alert('Pilih buku terlebih dahulu');
      return;
    }

    await fetch('/api/peminjaman', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id_user: session.user.id,
        buku: selectedBuku
      })
    });

    setSelectedBuku([]);
    fetchBuku();
    fetchPeminjaman();
    alert('Peminjaman berhasil diajukan! Menunggu persetujuan admin.');
  };

  const toggleBuku = (bukuId) => {
    if (selectedBuku.includes(bukuId)) {
      setSelectedBuku(selectedBuku.filter(id => id !== bukuId));
    } else {
      setSelectedBuku([...selectedBuku, bukuId]);
    }
  };

  const filteredBuku = buku.filter(b => 
    b.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.penulis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Navbar */}
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div>
                <div className="inline-flex items-center justify-center w-30 h-25">
                <img 
                src="/fotologo.png"
                className="w-full h-full object-contain"
                />
              </div>

                
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">{session?.user?.username}</p>
                <p className="text-xs text-gray-500">Siswa</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Katalog Buku */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4"> Katalog Buku</h2>
              
              {/* Search Bar */}
              <div className="relative">
                <input
                  type="text"
                  placeholder=" Cari judul atau penulis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-5 py-3 pl-12 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <span className="absolute left-4 top-3.5 text-gray-400 text-xl">🔍</span>
              </div>
            </div>

            {/* Book Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBuku.map(b => (
                <div
                  key={b.id}
                  className={`bg-white rounded-2xl shadow-sm border-2 transition-all hover:shadow-md ${
                    selectedBuku.includes(b.id)
                      ? 'border-blue-500 ring-2 ring-blue-200'
                      : 'border-gray-100'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-lg text-gray-800 line-clamp-2">{b.judul}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        b.stok > 5 ? 'bg-green-100 text-green-800' :
                        b.stok > 0 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {b.stok > 0 ? ` ${b.stok} tersedia` : '❌ Habis'}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400">✍️</span>
                        <span>{b.penulis}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400">🏢</span>
                        <span>{b.penerbit}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400">📅</span>
                        <span>{b.tahun}</span>
                      </p>
                    </div>

                    <button
                      onClick={() => toggleBuku(b.id)}
                      disabled={b.stok === 0}
                      className={`w-full py-3 rounded-xl font-medium transition shadow-sm ${
                        selectedBuku.includes(b.id)
                          ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                          : b.stok === 0
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                      }`}
                    >
                      {selectedBuku.includes(b.id) ? '✓ Dipilih' : b.stok === 0 ? '❌ Tidak Tersedia' : ' Pilih Buku'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredBuku.length === 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                <div className="text-6xl mb-4"></div>
                <p className="text-gray-500 text-lg">Buku tidak ditemukan</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Selected Books */}
            {selectedBuku.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 sticky top-24">
                <h3 className="text-lg font-bold text-gray-800 mb-4">🛒 Keranjang ({selectedBuku.length})</h3>
                <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                  {selectedBuku.map(id => {
                    const book = buku.find(b => b.id === id);
                    return (
                      <div key={id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm text-gray-700 line-clamp-1">{book?.judul}</span>
                        <button
                          onClick={() => toggleBuku(id)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          ✖️
                        </button>
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={handlePinjam}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition shadow-md font-medium"
                >
                  Ajukan Peminjaman
                </button>
              </div>
            )}

            {/* Riwayat Peminjaman */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">📋 Riwayat Peminjaman</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {peminjaman.map(p => (
                  <div key={p.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-semibold text-gray-700">#{p.id}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        p.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        p.status === 'approved' ? 'bg-green-100 text-green-800' :
                        p.status === 'rejected' ? 'bg-red-100 text-red-800' :
                        p.status === 'dipinjam' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {p.status === 'pending' ? '⏳ Menunggu' :
                         p.status === 'approved' ? '✅ Disetujui' :
                         p.status === 'rejected' ? '❌ Ditolak' :
                         p.status === 'dipinjam' ? '📖 Dipinjam' :
                         p.status}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <p>📅 Pinjam: {p.tanggal_pinjam}</p>
                      <p>📅 Kembali: {p.tanggal_kembali}</p>
                    </div>
                  </div>
                ))}
                {peminjaman.length === 0 && (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">📭</div>
                    <p className="text-gray-500 text-sm">Belum ada riwayat</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
