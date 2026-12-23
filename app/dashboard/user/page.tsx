'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/user' },
  { label: 'My Orders', href: '/dashboard/user/orders' },
  { label: 'Payment History', href: '/dashboard/user/payments' },
  { label: 'Profile', href: '/dashboard/profile' },
];

type Order = { quantityKg: number; totalAmount: number; orderStatus: string; paymentStatus: string };

export default function UserDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<{ data: Order[] }>('/api/profile/my-orders')
      .then((r) => setOrders(r.data || []))
      .catch((e) => setError(e.message || 'Failed to load dashboard'));
  }, []);

  const totalOrders = orders.length;
  const activeOrders = orders.filter((o) => ['pending', 'confirmed', 'dispatched'].includes(o.orderStatus)).length;
  const totalKg = orders.filter((o) => o.paymentStatus === 'paid').reduce((s, o) => s + o.quantityKg, 0);
  const totalSpent = orders.filter((o) => o.paymentStatus === 'paid').reduce((s, o) => s + o.totalAmount, 0);
  const stats = [
    { label: 'Total Orders', value: String(totalOrders) },
    { label: 'Active Orders', value: String(activeOrders) },
    { label: 'Total Kg Purchased', value: `${totalKg} kg` },
    { label: 'Total Spent', value: `BDT ${totalSpent.toLocaleString()}` },
  ];

  return (
    <DashboardShell
      role="User"
      title="Buyer Overview"
      subtitle="Track your pre-orders, payment status, and harvest deliveries from one place."
      navItems={nav}
    >
      {error && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}. Make sure backend is running and seeded.</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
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
          <li className="rounded-xl bg-[#faf7f0] p-4">Check payment history with transaction ID, method, and amount.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Track harvest dates and delivery progress for each batch.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Update your profile, delivery address, and contact details.</li>
        </ul>
      </div>
    </DashboardShell>
  );
}
