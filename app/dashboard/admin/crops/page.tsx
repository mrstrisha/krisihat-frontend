'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import { api } from '@/lib/api';
const nav = [
  { label: 'Overview', href: '/dashboard/admin' },{ label: 'Manage Crops', href: '/dashboard/admin/crops' },{ label: 'Manage Users', href: '/dashboard/admin/users' },{ label: 'All Batches', href: '/dashboard/admin/batches' },{ label: 'Transactions', href: '/dashboard/admin/transactions' },{ label: 'Profile', href: '/dashboard/profile' },
];
type Crop = { _id:string; name:string; category:string; season?:string; description?:string; image?:string; isActive?:boolean };
const empty: Omit<Crop,'_id'> = { name:'', category:'Fruit', season:'', description:'', image:'', isActive:true };
export default function AdminCrops() {
  const [rows,setRows]=useState<Crop[]>([]); const [form,setForm]=useState<Omit<Crop,'_id'>>(empty); const [editing,setEditing]=useState<string|null>(null); const [msg,setMsg]=useState('');
  const load=()=>api.get<{data:Crop[]}>('/api/crops').then(r=>setRows(r.data||[]));
  useEffect(()=>{ load(); },[]);
  const save=async(e:React.FormEvent)=>{ e.preventDefault(); setMsg(''); if(editing){ await api.put('/api/crops/' + editing, form); setMsg('Crop updated.'); } else { await api.post('/api/crops', form); setMsg('Crop created.'); } setForm(empty); setEditing(null); load(); };
  const edit=(c:Crop)=>{ setEditing(c._id); setForm({name:c.name,category:c.category,season:c.season||'',description:c.description||'',image:c.image||'',isActive:c.isActive!==false}); };
  const remove=async(id:string)=>{ if(!confirm('Delete this crop?')) return; await api.del('/api/crops/' + id); load(); };
  return (
    <DashboardShell role="Admin" title="Manage Crops" subtitle="Create and manage the master crop list used by operators when posting batches." navItems={nav}>
      <form onSubmit={save} className="mb-6 grid gap-3 rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm md:grid-cols-3">
        <input className="rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="Crop name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <select className="rounded-xl border border-[#d9dccf] px-4 py-3" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{['Fruit','Vegetable','Rice & Grain','Fish','Honey & Dairy','Spice'].map(c=><option key={c}>{c}</option>)}</select>
        <input className="rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="Season (e.g. May-July)" value={form.season} onChange={e=>setForm({...form,season:e.target.value})} />
        <input className="rounded-xl border border-[#d9dccf] px-4 py-3 md:col-span-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <label className="flex items-center gap-2 px-2 text-sm"><input type="checkbox" checked={!!form.isActive} onChange={e=>setForm({...form,isActive:e.target.checked})} /> Active</label>
        <div className="md:col-span-3 flex items-center gap-3"><button className="rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white">{editing?'Update Crop':'Add Crop'}</button>{editing && <button type="button" onClick={()=>{setEditing(null);setForm(empty);}} className="rounded-xl border border-[#d9dccf] px-5 py-3">Cancel</button>}{msg && <span className="text-sm text-green-700">{msg}</span>}</div>
      </form>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Name</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Season</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Actions</th></tr></thead><tbody>
        {rows.map(r=>(<tr key={r._id} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.name}</td><td className="px-5 py-4">{r.category}</td><td className="px-5 py-4">{r.season||'-'}</td><td className="px-5 py-4">{r.isActive===false?'Inactive':'Active'}</td><td className="px-5 py-4"><div className="flex gap-2"><button onClick={()=>edit(r)} className="rounded-lg border border-[#d9dccf] px-3 py-1.5 text-xs font-semibold">Edit</button><button onClick={()=>remove(r._id)} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700">Delete</button></div></td></tr>))}
        {rows.length===0 && <tr><td className="px-5 py-6 text-[#4b5a43]" colSpan={5}>No crops found. Add one or seed demo data.</td></tr>}
      </tbody></table></div>
    </DashboardShell>
  );
}
