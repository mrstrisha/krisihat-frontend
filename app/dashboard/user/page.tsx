'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useAuth } from '@/component/AuthProvider';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/user' },
  { label: 'My Orders', href: '/dashboard/user/orders' },
  { label: 'Payment History', href: '/dashboard/user/payments' },
  { label: 'Profile', href: '/dashboard/profile' },
];

type Stats = { totalOrders: number; activeOrders: number; totalKgPurchased: number; totalSpent: number };

function UserOverview() {
  const { refreshUser } = useAuth();
  const { toast } = useToast();
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    void refreshUser();
    api.get<{ data: Stats }>('/api/user/stats')
      .then((r) => setStats(r.data))
      .catch((e: unknown) => {
        const msg = e instanceof Error ? e.message : 'Failed to load dashboard';
        setError(msg);
        toast(msg, 'error');
      });
  }, [refreshUser, toast]);

  const cards = [
    { label: 'Total Orders', value: stats?.totalOrders ?? '...' },
    { label: 'Active Orders', value: stats?.activeOrders ?? '...' },
    { label: 'Total Kg Purchased', value: stats ? `${stats.totalKgPurchased} kg` : '...' },
    { label: 'Total Spent', value: stats ? `BDT ${Number(stats.totalSpent).toLocaleString()}` : '...' },
  ];

  return (
    <DashboardShell
      role="User"
      title="Buyer Overview"
      subtitle="Track your pre-orders, payment status, and harvest deliveries from one place."
      navItems={nav}
    >
      {error && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((s) => (
          <div key={s.label} className="rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm">
            <p className="text-sm text-[#4b5a43]">{s.label}</p>
            <p className="mt-3 text-3xl font-bold text-[#0C3020]">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">What you can do here</h2>
        <ul className="mt-4 grid gap-3 text-[#4b5a43] md:grid-cols-2">
          <li className="rounded-xl bg-[#faf7f0] p-4">See all your pre-orders and their status (confirmed, dispatched, delivered).</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Check SSLCommerz payment history with transaction ID, method, and amount.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Track harvest dates and delivery progress for each batch.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Update your profile, delivery address, and contact details.</li>
        </ul>
      </div>
    </DashboardShell>
  );
}

export default function UserDashboard() {
  return <ProtectedRoute role="user"><UserOverview /></ProtectedRoute>;
}
