'use client';
import { useCallback, useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/admin' },
  { label: 'Manage Crops', href: '/dashboard/admin/crops' },
  { label: 'Manage Users', href: '/dashboard/admin/users' },
  { label: 'All Batches', href: '/dashboard/admin/batches' },
  { label: 'Transactions', href: '/dashboard/admin/transactions' },
  { label: 'Profile', href: '/dashboard/profile' },
];
type U = { _id: string; name: string; email: string; role: string; district?: string; farmName?: string; isVerified?: boolean };

function AdminUsers() {
  const { toast } = useToast();
  const [rows, setRows] = useState<U[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    api.get<{ data: U[] }>('/api/admin/users')
      .then((r) => setRows(r.data || []))
      .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Failed to load users', 'error'))
      .finally(() => setLoading(false));
  }, [toast]);

  useEffect(() => { load(); }, [load]);

  const toggle = async (u: U) => {
    try {
      await api.patch('/api/admin/users/' + u._id + '/verify', { isVerified: !u.isVerified });
      toast(u.isVerified ? 'Operator unverified' : 'Operator verified', 'success');
      load();
    } catch (e: unknown) {
      toast(e instanceof Error ? e.message : 'Verification failed', 'error');
    }
  };

  return (
    <DashboardShell role="Admin" title="Manage Users" subtitle="View users and verify/unverify operator accounts. Only verified operators can post harvest batches." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Name</th><th className="px-5 py-4">Email</th><th className="px-5 py-4">Role</th><th className="px-5 py-4">District / Farm</th><th className="px-5 py-4">Verification</th><th className="px-5 py-4">Action</th></tr></thead><tbody>
        {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>Loading users...</td></tr>}
        {!loading && rows.map((r) => (<tr key={r._id} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.name}</td><td className="px-5 py-4">{r.email}</td><td className="px-5 py-4 capitalize">{r.role}</td><td className="px-5 py-4">{r.district || '-'}{r.farmName ? <div className="text-xs text-[#8a5a00]">{r.farmName}</div> : null}</td><td className="px-5 py-4">{r.role === 'operator' ? (r.isVerified ? 'Verified' : 'Pending') : '-'}</td><td className="px-5 py-4">{r.role === 'operator' && <button onClick={() => toggle(r)} className="rounded-lg border border-[#d9dccf] px-3 py-1.5 text-xs font-semibold">{r.isVerified ? 'Unverify' : 'Verify'}</button>}</td></tr>))}
        {!loading && rows.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>No users found. Seed demo data or register users.</td></tr>}
      </tbody></table></div>
    </DashboardShell>
  );
}

export default function AdminUsersPage() {
  return <ProtectedRoute role="admin"><AdminUsers /></ProtectedRoute>;
}
