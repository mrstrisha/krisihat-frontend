'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useAuth } from '@/component/AuthProvider';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

type Profile = { name: string; email: string; phone: string; district: string; address: string; farmName: string; role: 'user' | 'operator' | 'admin' };

function ProfileForm() {
  const { user, refreshUser } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState<Profile>({ name: '', email: '', phone: '', district: '', address: '', farmName: '', role: 'user' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get<{ data: Profile }>('/api/me')
      .then((r) => setForm((f) => ({ ...f, ...r.data })))
      .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Failed to load profile', 'error'));
  }, [toast]);

  const nav = [
    { label: 'User Dashboard', href: '/dashboard/user' },
    ...(user?.role === 'operator' ? [{ label: 'Operator Dashboard', href: '/dashboard/operator' }] : []),
    ...(user?.role === 'admin' ? [{ label: 'Admin Dashboard', href: '/dashboard/admin' }] : []),
    { label: 'Profile', href: '/dashboard/profile' },
  ];

  const roleLabel = user?.role === 'admin' ? 'Admin' : user?.role === 'operator' ? 'Operator' : 'User';

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await api.patch<{ data: Profile }>('/api/me', {
        name: form.name,
        phone: form.phone,
        district: form.district,
        address: form.address,
        farmName: form.farmName,
      });
      setForm((f) => ({ ...f, ...r.data }));
      await refreshUser();
      toast('Profile updated successfully', 'success');
    } catch (err: unknown) {
      toast(err instanceof Error ? err.message : 'Failed to save profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell role={roleLabel} title="Profile" subtitle="Update your name, phone, district, address, and farm name. Email and role are read-only." navItems={nav}>
      <form onSubmit={save} className="grid max-w-3xl gap-4 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm md:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm font-medium">Full Name</span><input required className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Email (read-only)</span><input className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" value={form.email || ''} readOnly /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Phone</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">District</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.district || ''} onChange={(e) => setForm({ ...form, district: e.target.value })} /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Address</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Farm / Group Name (Operator only)</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.farmName || ''} onChange={(e) => setForm({ ...form, farmName: e.target.value })} placeholder="Barind Mango Growers" /></label>
        <button disabled={loading} className="rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60 md:col-span-2">{loading ? 'Saving...' : 'Save Profile'}</button>
      </form>
    </DashboardShell>
  );
}

export default function ProfilePage() {
  return <ProtectedRoute><ProfileForm /></ProtectedRoute>;
}
