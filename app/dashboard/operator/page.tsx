'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useAuth } from '@/component/AuthProvider';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/operator' },
  { label: 'Add Batch', href: '/dashboard/operator/add-batch' },
  { label: 'My Batches', href: '/dashboard/operator/my-batches' },
  { label: 'Profile', href: '/dashboard/profile' },
];

type Stats = { totalBatches: number; openBatches: number; totalKgSold: number; totalRevenue: number };

function OperatorOverview() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.get<{ data: Stats }>('/api/operator/stats')
      .then((r) => setStats(r.data))
      .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Failed to load stats', 'error'));
  }, [toast]);

  const cards = [
    { label: 'Total Batches', value: stats?.totalBatches ?? '...' },
    { label: 'Open Batches', value: stats?.openBatches ?? '...' },
    { label: 'Total Kg Sold', value: stats ? `${stats.totalKgSold} kg` : '...' },
    { label: 'Total Revenue', value: stats ? `BDT ${Number(stats.totalRevenue).toLocaleString()}` : '...' },
  ];

  return (
    <DashboardShell role="Operator" title="Operator Overview" subtitle="Manage your harvest batches, track sold quantity, and handle buyer orders from your farm dashboard." navItems={nav}>
      {!user?.isVerified && (
        <div className="mb-6 rounded-2xl border border-[#f0d48a] bg-[#fff8df] p-4 text-sm text-[#7a5600]">
          Your operator account is <strong>pending admin verification</strong>. You can view this dashboard, but posting batches is enabled after an admin verifies you.
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((s) => (<div key={s.label} className="rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm"><p className="text-sm text-[#4b5a43]">{s.label}</p><p className="mt-3 text-3xl font-bold text-[#0C3020]">{s.value}</p></div>))}
      </div>
      <div className="mt-6 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">What you can do here</h2>
        <ul className="mt-4 grid gap-3 text-[#4b5a43] md:grid-cols-2">
          <li className="rounded-xl bg-[#faf7f0] p-4">Create harvest batches with crop, harvest date, price per kg, and capacity.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">See buyer orders for each batch and track sold/remaining kg.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Update batch status: Open → Dispatched → Delivered, or cancel a failed harvest.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Monitor revenue and performance for your own farm/group.</li>
        </ul>
        <Link href="/dashboard/operator/my-batches" className="mt-5 inline-block rounded-xl bg-[#0C3020] px-5 py-3 font-semibold text-white">Manage My Batches</Link>
      </div>
    </DashboardShell>
  );
}

export default function OperatorDashboard() {
  return <ProtectedRoute role="operator"><OperatorOverview /></ProtectedRoute>;
}
