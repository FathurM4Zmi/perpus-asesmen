'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import AdminDashboard from '@/components/AdminDashboard';
import SiswaDashboard from '@/components/SiswaDashboard';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!session) return null;

  return (
    <div>
      {(session.user.role === 'admin' || session.user.role === 'petugas') && <AdminDashboard />}
      {session.user.role === 'siswa' && <SiswaDashboard />}
    </div>
  );
}
