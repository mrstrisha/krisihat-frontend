'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from './AuthProvider';
import SiteChrome from './SiteChrome';

export default function ProtectedRoute({
  role,
  children,
}: {
  role?: 'user' | 'operator' | 'admin';
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace('/login');
      return;
    }
    if (role && user.role !== role) {
      router.replace('/dashboard');
    }
  }, [loading, user, role, router]);

  if (loading) {
    return (
      <SiteChrome>
        <main className="bg-[#faf7f0] px-6 py-24 text-center text-[#4b5a43]">
          Checking your session...
        </main>
      </SiteChrome>
    );
  }

  if (!user || (role && user.role !== role)) {
    return (
      <SiteChrome>
        <main className="bg-[#faf7f0] px-6 py-24 text-center text-[#4b5a43]">
          <h1 className="text-3xl font-bold text-[#18210f]">Access restricted</h1>
          <p className="mt-3">Redirecting you to the right page...</p>
          <Link href="/login" className="mt-6 inline-block rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white">
            Go to Login
          </Link>
        </main>
      </SiteChrome>
    );
  }

  return <>{children}</>;
}
