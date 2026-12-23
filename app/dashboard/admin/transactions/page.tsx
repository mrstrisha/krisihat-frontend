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
type Tx = { _id: string; tranId: string; buyerEmail: string; operatorEmail: string; cropName: string; amount: number; cardType: string; status: string; createdAt: string };
type TxData = { data: Tx[]; totalValidRevenue: number };

function AdminTransactions() {
  const { toast } = useToast();
  const [data, setData] = useState<TxData>({ data: [], totalValidRevenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<{ data: Tx[]; totalValidRevenue: number }>('/api/admin/payments')
      .then((r) => setData({ data: r.data || [], totalValidRevenue: r.totalValidRevenue || 0 }))
      .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Failed to load transactions', 'error'))
      .finally(() => setLoading(false));
  }, [toast]);

  const rows = data.data || [];
  return (
    <DashboardShell role="Admin" title="Transactions" subtitle="All SSLCommerz payment records across the platform. Total valid revenue is shown for admin monitoring." navItems={nav}>
      <div className="mb-4 rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm"><p className="text-sm text-[#4b5a43]">Total valid revenue</p><p className="mt-2 text-3xl font-bold text-[#0C3020]">BDT {Number(data.totalValidRevenue || 0).toLocaleString()}</p></div>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Tran ID</th><th className="px-5 py-4">Buyer</th><th className="px-5 py-4">Operator</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Method</th><th className="px-5 py-4">Status</th></tr></thead><tbody>
        {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={7}>Loading transactions...</td></tr>}
        {!loading && rows.map((r) => (<tr key={r._id} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.tranId}</td><td className="px-5 py-4">{r.buyerEmail || '-'}</td><td className="px-5 py-4">{r.operatorEmail || '-'}</td><td className="px-5 py-4">{r.cropName || '-'}</td><td className="px-5 py-4">BDT {r.amount}</td><td className="px-5 py-4">{r.cardType || 'SSLCommerz'}</td><td className="px-5 py-4">{r.status}</td></tr>))}
        {!loading && rows.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={7}>No transactions found.</td></tr>}
      </tbody></table></div>
    </DashboardShell>
  );
}

export default function AdminTransactionsPage() {
  return <ProtectedRoute role="admin"><AdminTransactions /></ProtectedRoute>;
}
