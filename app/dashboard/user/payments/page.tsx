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

type Payment = { _id: string; tranId: string; cropName: string; amount: number; method: string; status: string; createdAt: string };

export default function UserPayments() {
  const [rows, setRows] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get<{ data: Payment[] }>('/api/profile/my-payments').then((r) => setRows(r.data || [])).finally(() => setLoading(false)); }, []);
  return (
    <DashboardShell role="User" title="Payment History" subtitle="Your SSLCommerz/mock transaction records, including valid, failed, and cancelled payments." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]"><tr><th className="px-5 py-4">Transaction ID</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Method</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Date</th></tr></thead>
          <tbody>
            {loading && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>Loading payments...</td></tr>}
            {!loading && rows.length === 0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={6}>No payments found yet.</td></tr>}
            {rows.map((p) => (
              <tr key={p._id} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{p.tranId}</td><td className="px-5 py-4">{p.cropName || '-'}</td><td className="px-5 py-4">BDT {p.amount}</td><td className="px-5 py-4">{p.method}</td><td className="px-5 py-4">{p.status}</td><td className="px-5 py-4">{new Date(p.createdAt).toLocaleDateString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
