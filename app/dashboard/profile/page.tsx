'use client';
import { useEffect, useState } from 'react';
import DashboardShell from '@/component/DashboardShell';
import { api } from '@/lib/api';
const nav = [
  { label: 'User Dashboard', href: '/dashboard/user' },
  { label: 'Operator Dashboard', href: '/dashboard/operator' },
  { label: 'Admin Dashboard', href: '/dashboard/admin' },
  { label: 'Profile', href: '/dashboard/profile' },
];
type Profile = { name:string; email:string; phone:string; district:string; address:string; farmName:string; role:string };
export default function ProfilePage() {
  const [form,setForm]=useState<Profile>({name:'',email:'',phone:'',district:'',address:'',farmName:'',role:'user'});
  const [msg,setMsg]=useState(''); const [err,setErr]=useState('');
  useEffect(()=>{ api.get<{data:Profile}>('/api/profile/me').then(r=>setForm((f)=>({...f,...r.data}))).catch(()=>{}); },[]);
  const save=async(e:React.FormEvent)=>{ e.preventDefault(); setMsg(''); setErr(''); try{ const r=await api.patch<{data:Profile}>('/api/profile/me', form); setForm((f)=>({...f,...r.data})); setMsg('Profile saved.'); } catch(e:unknown){ setErr(e instanceof Error ? e.message : 'Failed'); } };
  return (
    <DashboardShell role="User" title="Profile" subtitle="Update your name, phone, district, address, and farm name. Email/role stay read-only in demo." navItems={nav}>
      <form onSubmit={save} className="grid max-w-3xl gap-4 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm md:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm font-medium">Full Name</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})} /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Email (read-only)</span><input className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" value={form.email||''} readOnly /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Phone</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.phone||''} onChange={e=>setForm({...form,phone:e.target.value})} /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">District</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.district||''} onChange={e=>setForm({...form,district:e.target.value})} /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Address</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.address||''} onChange={e=>setForm({...form,address:e.target.value})} /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Farm / Group Name (Operator only)</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.farmName||''} onChange={e=>setForm({...form,farmName:e.target.value})} placeholder="Barind Mango Growers" /></label>
        {err && <p className="md:col-span-2 text-sm text-red-700">{err}</p>}
        {msg && <p className="md:col-span-2 text-sm text-green-700">{msg}</p>}
        <button className="rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110 md:col-span-2">Save Profile</button>
      </form>
    </DashboardShell>
  );
}
