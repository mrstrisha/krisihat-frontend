'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/user' },
  { label: 'My Orders', href: '/dashboard/user/orders' },
  { label: 'Payment History', href: '/dashboard/user/payments' },
  { label: 'Profile', href: '/dashboard/profile' },
];

type Order = {
  _id: string;
  batchTitle: string;
  cropName: string;
  farmName: string;
  tranId: string;
  quantityKg: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

function UserOrders() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<{ data: Order[] }>('/api/user/orders')
      .then((r) => setOrders(r.data || []))
      .catch((e: unknown) => {
        const msg = e instanceof Error ? e.message : 'Failed to load orders';
        setError(msg);
        toast(msg, 'error');
      })
      .finally(() => setLoading(false));
  }, [toast]);

  return (
    <DashboardShell role="User" title="My Orders" subtitle="All your pre-orders with batch, quantity, amount, and live status." navItems={nav}>
      {error && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]"><tr><th className="px-5 py-4">Batch</th><th className="px-5 py-4">Farm</th><th className="px-5 py-4">Tran ID</th><th className="px-5 py-4">Kg</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Payment</th></tr></thead>
          <tbody>
            {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={7}>Loading orders...</td></tr>}
            {!loading && orders.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={7}>No orders yet. Browse harvest batches and place a pre-order.</td></tr>}
            {orders.map((o) => (
              <tr key={o._id} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{o.batchTitle}<div className="text-xs text-[#8a5a00]">{o.cropName}</div></td>
                <td className="px-5 py-4">{o.farmName || '-'}</td>
                <td className="px-5 py-4 text-xs">{o.tranId}</td>
                <td className="px-5 py-4">{o.quantityKg}</td>
                <td className="px-5 py-4">BDT {o.totalAmount}</td>
                <td className="px-5 py-4 capitalize">{o.status}</td>
                <td className="px-5 py-4 capitalize">{o.paymentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}

export default function UserOrdersPage() {
  return <ProtectedRoute role="user"><UserOrders /></ProtectedRoute>;
}
