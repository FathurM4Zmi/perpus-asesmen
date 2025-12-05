'use client';
import { signIn } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await signIn('credentials', {
      username,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result.error) {
      setError('Username atau password salah');
    } else {
      router.push('/dashboard');
    }
  };

  const quickLogin = (user, pass) => {
    setUsername(user);
    setPassword(pass);
  };

  const literaryQuotes = [
    '"Buku adalah jendela dunia" - Pepatah',
    '"Membaca adalah berpetualang" - Anonim',
    '"Perpustakaan adalah harta karun pengetahuan" - Cicero'
  ];

  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % literaryQuotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Books Animation */}
        <div className="absolute top-20 left-10 animate-float opacity-10">
          <div className="text-8xl">📚</div>
        </div>
        <div className="absolute top-40 right-20 animate-float-delayed opacity-10">
          <div className="text-7xl">📖</div>
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float-slow opacity-10">
          <div className="text-6xl">✒️</div>
        </div>
        <div className="absolute bottom-20 right-1/3 animate-float opacity-10">
          <div className="text-7xl">📜</div>
        </div>
        
        {/* Decorative Lines */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-300 to-transparent opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-300 to-transparent opacity-30"></div>
      </div>

      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className={`w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Left Side - Literary Section */}
          <div className="hidden md:block space-y-6 p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-24 h-24 mb-4 animate-pulse-slow">
                <img 
                  src="./fotologo.png" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                  alt="Logo"
                />
              </div>
              
              <h1 className="text-5xl font-serif font-bold text-amber-900 leading-tight">
                Perpustakaan<br/>
                <span className="text-amber-700">Digital</span>
              </h1>
              
              <div className="h-24 relative">
                {literaryQuotes.map((quote, index) => (
                  <p 
                    key={index}
                    className={`absolute inset-0 text-lg italic text-amber-800 font-serif transition-all duration-1000 ${
                      currentQuote === index 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-4'
                    }`}
                  >
                    {quote}
                  </p>
                ))}
              </div>

              {/* Decorative Book Stack */}
              <div className="flex gap-2 mt-8">
                <div className="w-3 h-32 bg-gradient-to-b from-amber-600 to-amber-800 rounded-sm shadow-lg transform -rotate-2"></div>
                <div className="w-3 h-36 bg-gradient-to-b from-orange-600 to-orange-800 rounded-sm shadow-lg"></div>
                <div className="w-3 h-28 bg-gradient-to-b from-yellow-600 to-yellow-800 rounded-sm shadow-lg transform rotate-2"></div>
                <div className="w-3 h-34 bg-gradient-to-b from-amber-700 to-amber-900 rounded-sm shadow-lg transform -rotate-1"></div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="space-y-6">
            {/* Mobile Logo */}
            <div className="md:hidden text-center mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 mb-3">
                <img 
                  src="./fotologo.png" 
                  className="w-full h-full object-contain"
                  alt="Logo"
                />
              </div>
              <h1 className="text-3xl font-serif font-bold text-amber-900">Perpustakaan Digital</h1>
            </div>

            {/* Login Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-amber-200 p-8 relative overflow-hidden">
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-100 to-transparent rounded-tr-full opacity-50"></div>
              
              <div className="relative z-10">
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-serif font-bold text-amber-900 mb-2">Selamat Datang</h2>
                  <p className="text-amber-700 text-sm italic">Masuki dunia pengetahuan tanpa batas</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-amber-900 mb-2 font-serif">Username</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-3.5 text-amber-600 text-xl transition-transform group-focus-within:scale-110">📖</div>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                        placeholder="Masukkan username"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-amber-900 mb-2 font-serif">Password</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-3.5 text-amber-600 text-xl transition-transform group-focus-within:scale-110">🔐</div>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all bg-amber-50/50 text-amber-900 placeholder-amber-400"
                        placeholder="Masukkan password"
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="bg-red-50 border-2 border-red-300 text-red-800 px-4 py-3 rounded-xl text-sm flex items-center gap-2 animate-shake">
                      <span className="text-lg">⚠️</span>
                      <span className="font-medium">{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-amber-600 via-amber-700 to-orange-600 text-white py-3.5 rounded-xl hover:from-amber-700 hover:via-amber-800 hover:to-orange-700 transition-all duration-300 font-serif font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Membuka Pintu Ilmu...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <span>Masuk Perpustakaan</span>
                        <span className="text-lg">→</span>
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Quick Login Demo */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-amber-200 p-5">
              <p className="text-sm font-serif font-semibold text-amber-900 mb-3 text-center flex items-center justify-center gap-2">
                <span>✨</span>
                <span>Akun Demo</span>
                <span>✨</span>
              </p>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => quickLogin('admin1', 'admin123')}
                  className="px-3 py-2.5 bg-gradient-to-br from-purple-100 to-purple-200 text-purple-800 rounded-lg hover:from-purple-200 hover:to-purple-300 transition-all text-xs font-semibold border border-purple-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                >
                  👑 Admin
                </button>
                <button
                  onClick={() => quickLogin('petugas1', 'petugas123')}
                  className="px-3 py-2.5 bg-gradient-to-br from-blue-100 to-blue-200 text-blue-800 rounded-lg hover:from-blue-200 hover:to-blue-300 transition-all text-xs font-semibold border border-blue-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                >
                  📋 Petugas
                </button>
                <button
                  onClick={() => quickLogin('siswa1', 'siswa123')}
                  className="px-3 py-2.5 bg-gradient-to-br from-green-100 to-green-200 text-green-800 rounded-lg hover:from-green-200 hover:to-green-300 transition-all text-xs font-semibold border border-green-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                >
                  🎓 Siswa
                </button>
              </div>
            </div>

            {/* Footer */}
            <p className="text-center text-amber-800 text-sm font-serif italic">
              © 2025 SMK Taruna Bhakti • Membaca adalah Jembatan Masa Depan
            </p>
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

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
          animation-delay: 1s;
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
