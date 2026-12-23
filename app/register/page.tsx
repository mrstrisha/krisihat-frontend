'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import SiteChrome from '@/component/SiteChrome';
import { useAuth } from '@/component/AuthProvider';
import { useToast } from '@/component/ToastProvider';
import { signIn, signUp } from '@/lib/auth-client';

const districts = ['Dhaka', 'Rajshahi', 'Dinajpur', 'Jessore', 'Pabna', 'Satkhira', 'Chattogram', 'Khulna', 'Sylhet', 'Bogra', 'Cumilla', 'Mymensingh'];

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    district: 'Dhaka',
    role: 'user',
    farmName: '',
    address: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        district: form.district,
        address: form.address,
        role: form.role,
        farmName: form.role === 'operator' ? form.farmName : '',
        isVerified: false,
      } as any);
      if (res.error) throw new Error(res.error.message || 'Could not create account');
      await refreshUser();
      toast('Account created! Welcome to KrishiHaat.', 'success');
      router.push(form.role === 'operator' ? '/dashboard/operator' : '/dashboard/user');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    await signIn.social({ provider: 'google', callbackURL: '/dashboard' });
  };

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#d9dccf] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Join KrishiHaat</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">Register</h1>
          <p className="mt-3 text-sm leading-6 text-[#4b5a43]">Create a buyer or operator account. Admin accounts are not self-registered. New operators are verified by an admin before posting batches.</p>

          <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={submit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Full Name</span>
              <input required value={form.name} onChange={(e) => set('name', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Your name" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Email</span>
              <input required type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Phone</span>
              <input required value={form.phone} onChange={(e) => set('phone', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="+880..." />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">District</span>
              <select value={form.district} onChange={(e) => set('district', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
                {districts.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Account Type</span>
              <select value={form.role} onChange={(e) => set('role', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
                <option value="user">User (Buyer)</option>
                <option value="operator">Operator (Farmer group)</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Farm / Group Name (Operator)</span>
              <input value={form.farmName} onChange={(e) => set('farmName', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Optional for buyers" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Address</span>
              <input value={form.address} onChange={(e) => set('address', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="House, road, area" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Password</span>
              <input required minLength={8} type="password" value={form.password} onChange={(e) => set('password', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="At least 8 characters" />
            </label>
            {error && <p className="md:col-span-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={loading} className="md:col-span-2 rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60">
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <button type="button" onClick={google} className="mt-4 w-full rounded-xl border border-[#d9dccf] px-5 py-3 font-semibold text-[#18210f] hover:bg-[#faf7f0]">
            Continue with Google
          </button>

          <p className="mt-6 text-sm text-[#4b5a43]">
            Already have an account? <Link href="/login" className="font-semibold text-[#0C3020] underline">Login</Link>
          </p>
        </div>
      </main>
    </SiteChrome>
  );
}
