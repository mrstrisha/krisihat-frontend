'use client';
import { useEffect, useState } from 'react';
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

type Stats = {
  users: number;
  operators: number;
  pendingOperators: number;
  batches: number;
  totalRevenue: number;
  revenueByCategory: { _id: string; revenue: number }[];
  monthlyOrders: { _id: string; count: number }[];
};

function AdminOverview() {
  const { toast } = useToast();
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<{ data: Stats }>('/api/admin/stats')
      .then((r) => setStats(r.data))
      .catch((e: unknown) => {
        const msg = e instanceof Error ? e.message : 'Failed to load analytics';
        setError(msg);
        toast(msg, 'error');
      });
  }, [toast]);

  const cards = [
    { label: 'Total Users', value: stats?.users ?? '...' },
    { label: 'Operators (Pending)', value: stats ? `${stats.operators} (${stats.pendingOperators} pending)` : '...' },
    { label: 'Total Batches', value: stats?.batches ?? '...' },
    { label: 'Total Revenue', value: stats ? `BDT ${Number(stats.totalRevenue).toLocaleString()}` : '...' },
  ];
  const revenueRows = stats?.revenueByCategory || [];
  const maxRevenue = Math.max(1, ...revenueRows.map((x) => x.revenue));
  const months = stats?.monthlyOrders || [];
  const maxMonth = Math.max(1, ...months.map((m) => m.count));

  return (
    <DashboardShell role="Admin" title="Platform Analytics" subtitle="Monitor users, operators, crops, harvest batches, and payment activity across KrishiHaat." navItems={nav}>
      {error && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((s) => (<div key={s.label} className="rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm"><p className="text-sm text-[#4b5a43]">{s.label}</p><p className="mt-3 text-3xl font-bold text-[#0C3020]">{s.value}</p></div>))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Revenue by Crop (Aggregation)</h2>
          <p className="mt-1 text-sm text-[#4b5a43]">Based on VALID SSLCommerz payments.</p>
          <div className="mt-6 space-y-4">
            {revenueRows.length === 0 && <p className="text-sm text-[#4b5a43]">No validated payments yet.</p>}
            {revenueRows.map((c) => (
              <div key={c._id}>
                <div className="mb-1 flex justify-between text-sm"><span>{c._id || 'Unknown'}</span><span>BDT {Number(c.revenue).toLocaleString()}</span></div>
                <div className="h-3 rounded-full bg-[#ece7d8]"><div className="h-3 rounded-full bg-[#D0840A]" style={{ width: `${Math.round((c.revenue / maxRevenue) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Orders per Month</h2>
          <div className="mt-6 flex h-52 items-end gap-4 border-b border-[#d9dccf] pb-2">
            {months.length === 0 && <p className="text-sm text-[#4b5a43]">No orders yet.</p>}
            {months.map((m) => (
              <div key={m._id} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-semibold text-[#18210f]">{m.count}</span>
                <div className="w-full max-w-14 rounded-t-lg bg-[#0C3020]" style={{ height: `${Math.max(8, Math.round((m.count / maxMonth) * 150))}px` }} />
                <span className="text-xs text-[#4b5a43]">{m._id}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

export default function AdminDashboard() {
  return <ProtectedRoute role="admin"><AdminOverview /></ProtectedRoute>;
}
