'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import { api } from '@/lib/api';
const nav = [
  { label: 'Overview', href: '/dashboard/admin' },{ label: 'Manage Crops', href: '/dashboard/admin/crops' },{ label: 'Manage Users', href: '/dashboard/admin/users' },{ label: 'All Batches', href: '/dashboard/admin/batches' },{ label: 'Transactions', href: '/dashboard/admin/transactions' },{ label: 'Profile', href: '/dashboard/profile' },
];
type Tx = { _id:string; tranId:string; buyerEmail:string; operatorName:string; cropName:string; amount:number; method:string; status:string };
type TxData = { transactions: Tx[]; totalValidRevenue:number };
export default function AdminTransactions() {
  const [data,setData]=useState<TxData>({transactions:[], totalValidRevenue:0});
  useEffect(()=>{ api.get<{data:TxData}>('/api/admin/transactions').then(r=>setData(r.data||{transactions:[],totalValidRevenue:0})); },[]);
  const rows = data.transactions || [];
  return (
    <DashboardShell role="Admin" title="Transactions" subtitle="All payment records across the platform. Total valid revenue is shown for admin monitoring." navItems={nav}>
      <div className="mb-4 rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm"><p className="text-sm text-[#4b5a43]">Total valid revenue</p><p className="mt-2 text-3xl font-bold text-[#0C3020]">BDT {Number(data.totalValidRevenue||0).toLocaleString()}</p></div>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Tran ID</th><th className="px-5 py-4">Buyer</th><th className="px-5 py-4">Operator</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Method</th><th className="px-5 py-4">Status</th></tr></thead><tbody>
        {rows.map((r:Tx)=>(<tr key={r._id} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.tranId}</td><td className="px-5 py-4">{r.buyerEmail||'-'}</td><td className="px-5 py-4">{r.operatorName||'-'}</td><td className="px-5 py-4">{r.cropName||'-'}</td><td className="px-5 py-4">BDT {r.amount}</td><td className="px-5 py-4">{r.method}</td><td className="px-5 py-4">{r.status}</td></tr>))}
        {rows.length===0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={7}>No transactions found.</td></tr>}
      </tbody></table></div>
    </DashboardShell>
  );
}
