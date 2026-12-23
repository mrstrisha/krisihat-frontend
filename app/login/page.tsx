'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import SiteChrome from '@/component/SiteChrome';
import { useAuth } from '@/component/AuthProvider';
import { useToast } from '@/component/ToastProvider';
import { signIn, signIn as googleSignIn } from '@/lib/auth-client';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { refreshUser } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const goNext = (role?: string) => {
    const next = params.get('next');
    if (next && next.startsWith('/')) return router.push(next);
    if (role === 'admin') return router.push('/dashboard/admin');
    if (role === 'operator') return router.push('/dashboard/operator');
    return router.push('/dashboard/user');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await signIn.email({ email, password });
      if (res.error) throw new Error(res.error.message || 'Invalid email or password');
      await refreshUser();
      toast('Welcome back to KrishiHaat!', 'success');
      goNext((res.data?.user as any)?.role);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    setError('');
    await googleSignIn.social({ provider: 'google', callbackURL: '/dashboard' });
  };

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-[#d9dccf] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Welcome back</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">Login</h1>
          <p className="mt-3 text-sm leading-6 text-[#4b5a43]">Login to manage your orders, batches, or admin panel.</p>

          <form className="mt-8 space-y-4" onSubmit={submit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Email</span>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Password</span>
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Enter password" />
            </label>
            {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60">
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-5 flex items-center gap-3 text-xs uppercase tracking-widest text-[#8a8f83]">
            <span className="h-px flex-1 bg-[#e7e2d5]" /> or <span className="h-px flex-1 bg-[#e7e2d5]" />
          </div>
          <button type="button" onClick={google} className="mt-5 w-full rounded-xl border border-[#d9dccf] px-5 py-3 font-semibold text-[#18210f] hover:bg-[#faf7f0]">
            Continue with Google
          </button>

          <p className="mt-6 text-sm text-[#4b5a43]">
            New here? <Link href="/register" className="font-semibold text-[#0C3020] underline">Create an account</Link>
          </p>
          <div className="mt-6 rounded-xl bg-[#faf7f0] p-4 text-xs leading-6 text-[#4b5a43]">
            <p className="font-semibold text-[#18210f]">Demo accounts (seeded)</p>
            <p>Admin: admin@krishihaat.com / Admin@123</p>
            <p>Operator: operator@krishihaat.com / Operator@123</p>
            <p>Buyer: buyer@krishihaat.com / Buyer@123</p>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<SiteChrome><main className="bg-[#faf7f0] px-6 py-24 text-center text-[#4b5a43]">Loading...</main></SiteChrome>}>
      <LoginForm />
    </Suspense>
  );
}
