'use client';
import { useState, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';

export default function SiswaDashboard() {
  const { data: session } = useSession();
  const [buku, setBuku] = useState([]);
  const [peminjaman, setPeminjaman] = useState([]);
  const [selectedBuku, setSelectedBuku] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
              <div className="inline-flex items-center justify-center w-16 h-16 animate-pulse-slow">
                <img 
                  src="/fotologo.png"
                  className="w-full h-full object-contain drop-shadow-lg"
                  alt="Logo"
                />
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold text-amber-900">Perpustakaan Digital</h1>
                <p className="text-xs text-amber-700 italic">Jendela Ilmu Pengetahuan</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right px-4 py-2 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-sm font-semibold text-amber-900">{session?.user?.username}</p>
                <p className="text-xs text-amber-700 flex items-center gap-1">
                  <span>🎓</span>
                  <span>Siswa</span>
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
            <h2 className="text-3xl font-serif font-bold text-white mb-2">
              Selamat Datang, {session?.user?.username}! 📚
            </h2>
            <p className="text-amber-100 italic text-lg">
              "Buku adalah jendela dunia, membaca adalah kuncinya"
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Katalog Buku */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-3xl font-serif font-bold text-amber-900 mb-4 flex items-center gap-3">
                <span>📖</span>
                <span>Katalog Buku</span>
              </h2>
              
              {/* Search Bar */}
              <div className="relative group">
                <input
                  type="text"
                  placeholder="🔍 Cari judul atau penulis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-5 py-4 pl-12 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-white/80 backdrop-blur-sm text-amber-900 placeholder-amber-400 shadow-sm"
                />
                <span className="absolute left-4 top-4 text-amber-600 text-xl transition-transform group-focus-within:scale-110">🔍</span>
              </div>
            </div>

            {/* Book Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredBuku.map(b => (
                <div
                  key={b.id}
                  className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border-2 transition-all hover:shadow-xl transform hover:-translate-y-1 ${
                    selectedBuku.includes(b.id)
                      ? 'border-amber-500 ring-4 ring-amber-200 shadow-amber-200'
                      : 'border-amber-200'
                  }`}
                >
                  <div className="p-6 relative">
                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full opacity-50"></div>
                    
                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <h3 className="font-serif font-bold text-lg text-amber-900 line-clamp-2 flex-1 pr-2">{b.judul}</h3>
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                        b.stok > 5 ? 'bg-green-100 text-green-800 border border-green-300' :
                        b.stok > 0 ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' :
                        'bg-red-100 text-red-800 border border-red-300'
                      }`}>
                        {b.stok > 0 ? `✓ ${b.stok}` : '✗ Habis'}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-5 text-sm text-amber-800 bg-amber-50/50 rounded-xl p-4 border border-amber-100">
                      <p className="flex items-center gap-2">
                        <span className="text-amber-600">✍️</span>
                        <span className="font-medium">{b.penulis}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-amber-600">🏢</span>
                        <span>{b.penerbit}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-amber-600">📅</span>
                        <span>{b.tahun}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-amber-600">📚</span>
                        <span className="text-xs italic">{b.nama_kategori || 'Umum'}</span>
                      </p>
                    </div>

                    <button
                      onClick={() => toggleBuku(b.id)}
                      disabled={b.stok === 0}
                      className={`w-full py-3 rounded-xl font-serif font-semibold transition-all shadow-md transform ${
                        selectedBuku.includes(b.id)
                          ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 scale-105'
                          : b.stok === 0
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700 hover:scale-105'
                      }`}
                    >
                      {selectedBuku.includes(b.id) ? '✓ Terpilih' : b.stok === 0 ? '✗ Tidak Tersedia' : '📖 Pilih Buku'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredBuku.length === 0 && (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-2 border-amber-200 p-12 text-center">
                <div className="text-7xl mb-4">📚</div>
                <p className="text-amber-800 text-xl font-serif">Buku tidak ditemukan</p>
                <p className="text-amber-600 text-sm mt-2 italic">Coba kata kunci lain</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Selected Books */}
            {selectedBuku.length > 0 && (
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-amber-300 p-6 sticky top-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full opacity-50"></div>
                <h3 className="text-xl font-serif font-bold text-amber-900 mb-4 flex items-center gap-2 relative z-10">
                  <span>🛒</span>
                  <span>Keranjang</span>
                  <span className="ml-auto bg-amber-600 text-white text-sm px-3 py-1 rounded-full">{selectedBuku.length}</span>
                </h3>
                <div className="space-y-2 mb-5 max-h-64 overflow-y-auto relative z-10">
                  {selectedBuku.map(id => {
                    const book = buku.find(b => b.id === id);
                    return (
                      <div key={id} className="flex justify-between items-center p-3 bg-amber-50 rounded-xl border border-amber-200 hover:bg-amber-100 transition">
                        <span className="text-sm text-amber-900 font-medium line-clamp-1 flex-1">{book?.judul}</span>
                        <button
                          onClick={() => toggleBuku(id)}
                          className="text-red-500 hover:text-red-700 hover:scale-110 transition-transform ml-2"
                        >
                          ✖
                        </button>
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={handlePinjam}
                  className="w-full py-3.5 bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white rounded-xl hover:from-green-600 hover:via-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl font-serif font-bold transform hover:-translate-y-0.5 relative z-10"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>📤</span>
                    <span>Ajukan Peminjaman</span>
                  </span>
                </button>
              </div>
            )}

            {/* Riwayat Peminjaman */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-amber-200 p-6 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-100 to-transparent rounded-tr-full opacity-50"></div>
              <h3 className="text-xl font-serif font-bold text-amber-900 mb-4 flex items-center gap-2 relative z-10">
                <span>📋</span>
                <span>Riwayat Peminjaman</span>
              </h3>
              <div className="space-y-3 max-h-[500px] overflow-y-auto relative z-10 pr-2">
                {peminjaman.map(p => (
                  <div key={p.id} className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200 hover:shadow-md transition">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-sm font-bold text-amber-900 bg-amber-200 px-3 py-1 rounded-lg">#{p.id}</span>
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                        p.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-2 border-yellow-300' :
                        p.status === 'approved' ? 'bg-green-100 text-green-800 border-2 border-green-300' :
                        p.status === 'rejected' ? 'bg-red-100 text-red-800 border-2 border-red-300' :
                        p.status === 'dipinjam' ? 'bg-blue-100 text-blue-800 border-2 border-blue-300' :
                        'bg-gray-100 text-gray-800 border-2 border-gray-300'
                      }`}>
                        {p.status === 'pending' ? '⏳ Menunggu' :
                         p.status === 'approved' ? '✅ Disetujui' :
                         p.status === 'rejected' ? '❌ Ditolak' :
                         p.status === 'dipinjam' ? '📖 Dipinjam' :
                         p.status}
                      </span>
                    </div>
                    <div className="text-sm text-amber-800 space-y-2 bg-white/50 rounded-lg p-3">
                      <p className="flex items-center gap-2">
                        <span className="text-amber-600">📅</span>
                        <span className="font-medium">Pinjam:</span>
                        <span>{p.tanggal_pinjam}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-amber-600">📅</span>
                        <span className="font-medium">Kembali:</span>
                        <span>{p.tanggal_kembali}</span>
                      </p>
                    </div>
                  </div>
                ))}
                {peminjaman.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-3">📭</div>
                    <p className="text-amber-700 font-serif text-lg">Belum ada riwayat</p>
                    <p className="text-amber-600 text-sm italic mt-1">Mulai pinjam buku sekarang</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-5deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite; animation-delay: 1s; }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; animation-delay: 2s; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
