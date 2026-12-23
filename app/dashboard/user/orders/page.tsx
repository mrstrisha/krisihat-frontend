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

type Order = { _id: string; batch?: { title?: string; farmName?: string }; quantityKg: number; totalAmount: number; orderStatus: string; paymentStatus: string };

export default function UserOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get<{ data: Order[] }>('/api/profile/my-orders').then((r) => setOrders(r.data || [])).finally(() => setLoading(false));
  }, []);
  return (
    <DashboardShell role="User" title="My Orders" subtitle="All your pre-orders with batch, quantity, amount, and live status." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]"><tr><th className="px-5 py-4">Batch</th><th className="px-5 py-4">Farm</th><th className="px-5 py-4">Kg</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Order Status</th><th className="px-5 py-4">Payment</th></tr></thead>
          <tbody>
            {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>Loading orders...</td></tr>}
            {!loading && orders.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>No orders yet. Browse harvest batches and place a pre-order.</td></tr>}
            {orders.map((o) => (
              <tr key={o._id} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{o.batch?.title || 'Batch'}</td>
                <td className="px-5 py-4">{o.batch?.farmName || '-'}</td>
                <td className="px-5 py-4">{o.quantityKg}</td>
                <td className="px-5 py-4">BDT {o.totalAmount}</td>
                <td className="px-5 py-4 capitalize">{o.orderStatus}</td>
                <td className="px-5 py-4 capitalize">{o.paymentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
