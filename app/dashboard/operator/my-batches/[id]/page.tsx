'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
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
type Order = {
  _id: string; buyerName: string; buyerEmail: string; buyerPhone: string;
  deliveryAddress: string; deliveryDistrict: string; quantityKg: number;
  totalAmount: number; paymentStatus: string; status: string;
};

function BatchOrders() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    api.get<{ data: Order[] }>(`/api/operator/batches/${id}/orders`)
      .then((r) => setOrders(r.data || []))
      .catch((e: unknown) => {
        const msg = e instanceof Error ? e.message : 'Failed to load orders';
        setError(msg);
        toast(msg, 'error');
      })
      .finally(() => setLoading(false));
  }, [id, toast]);

  return (
    <DashboardShell role="Operator" title="Batch Orders" subtitle="Buyer orders for this batch, including delivery details and payment status." navItems={nav}>
      {error && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]"><tr><th className="px-5 py-4">Buyer</th><th className="px-5 py-4">Phone</th><th className="px-5 py-4">Address</th><th className="px-5 py-4">Qty</th><th className="px-5 py-4">Total</th><th className="px-5 py-4">Payment</th><th className="px-5 py-4">Order Status</th></tr></thead>
          <tbody>
            {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={7}>Loading...</td></tr>}
            {!loading && orders.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={7}>No orders for this batch yet.</td></tr>}
            {orders.map((o) => (
              <tr key={o._id} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{o.buyerName}<div className="text-xs text-[#6a7563]">{o.buyerEmail}</div></td>
                <td className="px-5 py-4">{o.buyerPhone}</td>
                <td className="px-5 py-4">{o.deliveryAddress}, {o.deliveryDistrict}</td>
                <td className="px-5 py-4">{o.quantityKg} kg</td>
                <td className="px-5 py-4">BDT {o.totalAmount}</td>
                <td className="px-5 py-4 capitalize">{o.paymentStatus}</td>
                <td className="px-5 py-4 capitalize">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}

export default function BatchOrdersPage() {
  return <ProtectedRoute role="operator"><BatchOrders /></ProtectedRoute>;
}
