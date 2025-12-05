'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function Home() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (status === 'authenticated') {
      router.push('/dashboard');
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [router, status]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float opacity-10">
          <div className="text-9xl">📚</div>
        </div>
        <div className="absolute top-40 right-20 animate-float-delayed opacity-10">
          <div className="text-8xl">📖</div>
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float-slow opacity-10">
          <div className="text-7xl">✒️</div>
        </div>
      </div>

      <div className={`text-center relative z-10 transition-all duration-1000 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="inline-flex items-center justify-center w-32 h-32 mb-6 animate-pulse-slow">
          <img 
            src="./fotologo.png" 
            className="w-full h-full object-contain drop-shadow-2xl"
            alt="Logo"
          />
        </div>
        <h1 className="text-5xl font-serif font-bold text-amber-900 mb-4">
          Perpustakaan Digital
        </h1>
        <p className="text-xl text-amber-700 italic mb-8">
          "Membuka Jendela Dunia Melalui Literasi"
        </p>
        <div className="flex items-center justify-center gap-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-700"></div>
          <p className="text-amber-800 font-medium">Memuat...</p>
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
