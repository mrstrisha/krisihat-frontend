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

type Payment = { _id: string; tranId: string; cropName: string; amount: number; cardType: string; status: string; createdAt: string };

function UserPayments() {
  const { toast } = useToast();
  const [rows, setRows] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get<{ data: Payment[] }>('/api/user/payments')
      .then((r) => setRows(r.data || []))
      .catch((e: unknown) => {
        const msg = e instanceof Error ? e.message : 'Failed to load payments';
        setError(msg);
        toast(msg, 'error');
      })
      .finally(() => setLoading(false));
  }, [toast]);

  return (
    <DashboardShell role="User" title="Payment History" subtitle="Your SSLCommerz transaction records, including valid, failed, and cancelled payments." navItems={nav}>
      {error && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]"><tr><th className="px-5 py-4">Transaction ID</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Method</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Date</th></tr></thead>
          <tbody>
            {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>Loading payments...</td></tr>}
            {!loading && rows.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>No payments found yet.</td></tr>}
            {rows.map((p) => (
              <tr key={p._id} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{p.tranId}</td>
                <td className="px-5 py-4">{p.cropName || '-'}</td>
                <td className="px-5 py-4">BDT {p.amount}</td>
                <td className="px-5 py-4">{p.cardType || 'SSLCommerz'}</td>
                <td className="px-5 py-4">{p.status}</td>
                <td className="px-5 py-4">{new Date(p.createdAt).toLocaleDateString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}

export default function UserPaymentsPage() {
  return <ProtectedRoute role="user"><UserPayments /></ProtectedRoute>;
}
