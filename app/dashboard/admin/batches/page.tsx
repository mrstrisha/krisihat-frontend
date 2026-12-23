'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useToast } from '@/component/ToastProvider';
import { api, ApiPaginated } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/admin' },
  { label: 'Manage Crops', href: '/dashboard/admin/crops' },
  { label: 'Manage Users', href: '/dashboard/admin/users' },
  { label: 'All Batches', href: '/dashboard/admin/batches' },
  { label: 'Transactions', href: '/dashboard/admin/transactions' },
  { label: 'Profile', href: '/dashboard/profile' },
];
type Batch = { _id: string; title: string; operatorName?: string; farmName?: string; cropName: string; totalKg: number; availableKg: number; status: string };

function AdminBatches() {
  const { toast } = useToast();
  const [rows, setRows] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<ApiPaginated<Batch[]>>('/api/admin/batches')
      .then((r) => setRows(r.batches || []))
      .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Failed to load batches', 'error'))
      .finally(() => setLoading(false));
  }, [toast]);

  return (
    <DashboardShell role="Admin" title="All Batches" subtitle="Read-only view of every harvest batch on the platform." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Batch</th><th className="px-5 py-4">Operator</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Sold/Total kg</th><th className="px-5 py-4">Status</th></tr></thead><tbody>
        {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={5}>Loading batches...</td></tr>}
        {!loading && rows.map((r) => (<tr key={r._id} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.title}</td><td className="px-5 py-4">{r.operatorName || r.farmName || '-'}</td><td className="px-5 py-4">{r.cropName}</td><td className="px-5 py-4">{r.totalKg - r.availableKg}/{r.totalKg}</td><td className="px-5 py-4 capitalize">{r.status}</td></tr>))}
        {!loading && rows.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={5}>No batches found.</td></tr>}
      </tbody></table></div>
    </DashboardShell>
  );
}

export default function AdminBatchesPage() {
  return <ProtectedRoute role="admin"><AdminBatches /></ProtectedRoute>;
}
