'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import { api } from '@/lib/api';
const nav = [
  { label: 'Overview', href: '/dashboard/admin' },
  { label: 'Manage Crops', href: '/dashboard/admin/crops' },
  { label: 'Manage Users', href: '/dashboard/admin/users' },
  { label: 'All Batches', href: '/dashboard/admin/batches' },
  { label: 'Transactions', href: '/dashboard/admin/transactions' },
  { label: 'Profile', href: '/dashboard/profile' },
];
type Cat = { _id:string; count:number };
type Stats = { users:number; operators:number; pendingOperators:number; batches:number; totalRevenue:number; byCategory:Cat[] };
export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  useEffect(()=>{ api.get<{data:Stats}>('/api/admin/stats').then(r=>setStats(r.data)).catch(()=>{}); },[]);
  const cards = [
    { label: 'Total Users', value: stats?.users ?? '...' },
    { label: 'Operators (Pending)', value: stats ? stats.operators + ' (' + stats.pendingOperators + ' pending)' : '...' },
    { label: 'Total Batches', value: stats?.batches ?? '...' },
    { label: 'Total Revenue', value: stats ? 'BDT ' + Number(stats.totalRevenue).toLocaleString() : '...' },
  ];
  return (
    <DashboardShell role="Admin" title="Platform Analytics" subtitle="Monitor users, operators, crops, harvest batches, and payment activity across KrishiHaat." navItems={nav}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((s) => (<div key={s.label} className="rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm"><p className="text-sm text-[#4b5a43]">{s.label}</p><p className="mt-3 text-3xl font-bold text-[#0C3020]">{s.value}</p></div>))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">What admin manages</h2>
          <ul className="mt-4 space-y-3 text-[#4b5a43]">
            <li className="rounded-xl bg-[#faf7f0] p-4">Crop master data (create, edit, activate/deactivate).</li>
            <li className="rounded-xl bg-[#faf7f0] p-4">Operator verification and user management.</li>
            <li className="rounded-xl bg-[#faf7f0] p-4">All batches and their fulfillment status.</li>
            <li className="rounded-xl bg-[#faf7f0] p-4">All transactions and platform revenue analytics.</li>
          </ul>
          <p className="mt-4 text-xs text-[#6a7563]">Demo mode: no login required. Seed data via backend POST /api/admin/seed.</p>
        </div>
        <div className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Batches by Category</h2>
          <div className="mt-6 space-y-4">
            {(stats?.byCategory?.length ? stats.byCategory : [{_id:'Fruit',count:0},{_id:'Rice & Grain',count:0},{_id:'Honey & Dairy',count:0}]).map((c:Cat) => {
              const max = Math.max(1, ...(stats?.byCategory||[]).map((x:Cat)=>x.count||0));
              const pct = Math.round(((c.count||0)/max)*100);
              return <div key={c._id||'x'}><div className="mb-1 flex justify-between text-sm"><span>{c._id || 'Unknown'}</span><span>{c.count || 0}</span></div><div className="h-3 rounded-full bg-[#ece7d8]"><div className="h-3 rounded-full bg-[#D0840A]" style={{ width: pct + '%' }} /></div></div>;
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
