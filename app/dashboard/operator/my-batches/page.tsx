'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/operator' },
  { label: 'Add Batch', href: '/dashboard/operator/add-batch' },
  { label: 'My Batches', href: '/dashboard/operator/my-batches' },
  { label: 'Profile', href: '/dashboard/profile' },
];
type Batch = { _id: string; title: string; cropName: string; totalKg: number; availableKg: number; pricePerKg: number; status: string };

function MyBatches() {
  const { toast } = useToast();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    api.get<{ data: Batch[] }>('/api/operator/batches')
      .then((r) => setBatches(r.data || []))
      .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Failed to load batches', 'error'))
      .finally(() => setLoading(false));
  }, [toast]);

  useEffect(() => { load(); }, [load]);

  const setStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/api/batches/${id}/status`, { status });
      toast(`Batch marked ${status}`, 'success');
      load();
    } catch (e: unknown) {
      toast(e instanceof Error ? e.message : 'Status update failed', 'error');
    }
  };

  return (
    <DashboardShell role="Operator" title="My Batches" subtitle="Manage your posted harvest batches, see sold quantity, and update status." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]"><tr><th className="px-5 py-4">Title</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Sold / Total</th><th className="px-5 py-4">Price/kg</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Actions</th></tr></thead>
          <tbody>
            {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>Loading batches...</td></tr>}
            {!loading && batches.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>No batches yet. <Link className="underline text-[#0C3020]" href="/dashboard/operator/add-batch">Create one</Link>.</td></tr>}
            {batches.map((b) => (
              <tr key={b._id} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{b.title}</td>
                <td className="px-5 py-4">{b.cropName}</td>
                <td className="px-5 py-4">{b.totalKg - b.availableKg}/{b.totalKg} kg</td>
                <td className="px-5 py-4">BDT {b.pricePerKg}</td>
                <td className="px-5 py-4 capitalize">{b.status}</td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/dashboard/operator/my-batches/${b._id}`} className="rounded-lg border border-[#d9dccf] px-3 py-1.5 text-xs font-semibold text-[#18210f]">View orders</Link>
                    {b.status === 'open' && <button onClick={() => setStatus(b._id, 'dispatched')} className="rounded-lg bg-[#0C3020] px-3 py-1.5 text-xs font-semibold text-white">Dispatch</button>}
                    {b.status === 'dispatched' && <button onClick={() => setStatus(b._id, 'delivered')} className="rounded-lg bg-[#0C3020] px-3 py-1.5 text-xs font-semibold text-white">Mark delivered</button>}
                    {b.status === 'open' && <button onClick={() => setStatus(b._id, 'cancelled')} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700">Cancel</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}

export default function MyBatchesPage() {
  return <ProtectedRoute role="operator"><MyBatches /></ProtectedRoute>;
}
