'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardShell from '@/component/DashboardShell';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/operator' },
  { label: 'Add Batch', href: '/dashboard/operator/add-batch' },
  { label: 'My Batches', href: '/dashboard/operator/my-batches' },
  { label: 'Profile', href: '/dashboard/profile' },
];
type Crop = { _id:string; name:string; category:string; isActive?:boolean };
type FormState = { cropName:string; category:string; title:string; description:string; district:string; harvestDate:string; pricePerKg:number; totalKg:number; minOrderKg:number; deliveryCharge:number; image:string; farmName:string; operatorName:string; operatorEmail:string };

export default function AddBatchPage() {
  const router = useRouter();
  const [crops, setCrops] = useState<Crop[]>([]);
  const [form, setForm] = useState<FormState>({ cropName:'Himsagar Mango', category:'Fruit', title:'', description:'', district:'Rajshahi', harvestDate:'2026-06-10', pricePerKg:120, totalKg:500, minOrderKg:5, deliveryCharge:80, image:'/Frame04.png', farmName:'Barind Mango Growers', operatorName:'Abdul Karim', operatorEmail:'operator@krishihaat.com' });
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [loading, setLoading] = useState(false);
  useEffect(() => { api.get<{data:Crop[]}>('/api/crops').then(r=>setCrops((r.data||[]).filter((c:Crop)=>c.isActive !== false))).catch(()=>{}); }, []);
  const set = <K extends keyof FormState>(k:K,v:FormState[K])=>setForm(f=>({...f,[k]:v}));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(''); setMsg(''); setLoading(true);
    try {
      const selected = crops.find(c=>c.name===form.cropName);
      await api.post('/api/batches', { ...form, crop: selected?._id, category: selected?.category || form.category, availableKg: form.totalKg, status:'open' });
      setMsg('Batch created successfully.');
      setTimeout(()=>router.push('/dashboard/operator/my-batches'), 700);
    } catch (e:unknown) { setErr(e instanceof Error ? e.message : 'Failed to create batch'); }
    finally { setLoading(false); }
  };
  return (
    <DashboardShell role="Operator" title="Add Harvest Batch" subtitle="Post a new upcoming harvest batch for buyers to pre-order." navItems={nav}>
      <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm md:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm font-medium">Crop</span>
          <select className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.cropName} onChange={e=>{const c=crops.find(x=>x.name===e.target.value); set('cropName', e.target.value); if(c) set('category', c.category);}}>
            {(crops.length?crops:[{_id:'1',name:'Himsagar Mango',category:'Fruit'},{_id:'2',name:'Kataribhog Rice',category:'Rice & Grain'},{_id:'3',name:'Bombai Lychee',category:'Fruit'},{_id:'4',name:'Sundarbans Honey',category:'Honey & Dairy'},{_id:'5',name:'Seasonal Vegetables',category:'Vegetable'},{_id:'6',name:'Deshi Katla Fish',category:'Fish'}]).map((c:Crop)=><option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
        </label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Harvest Date</span><input type="date" value={form.harvestDate} onChange={e=>set('harvestDate',e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" required /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Title</span><input value={form.title} onChange={e=>set('title',e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="Rajshahi Himsagar Mango, early harvest" required /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Description</span><textarea value={form.description} onChange={e=>set('description',e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" rows={4} placeholder="Describe quality, farm, packing..." /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">District</span><input value={form.district} onChange={e=>set('district',e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" required /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Image URL / public path</span><input value={form.image} onChange={e=>set('image',e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="/Frame01.png" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Total Kg</span><input type="number" min={1} value={form.totalKg} onChange={e=>set('totalKg',Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" required /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Price per Kg (BDT)</span><input type="number" min={1} value={form.pricePerKg} onChange={e=>set('pricePerKg',Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" required /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Minimum Order (kg)</span><input type="number" min={1} value={form.minOrderKg} onChange={e=>set('minOrderKg',Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Delivery Charge (BDT)</span><input type="number" min={0} value={form.deliveryCharge} onChange={e=>set('deliveryCharge',Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        {err && <p className="md:col-span-2 text-sm text-red-700">{err}</p>}
        {msg && <p className="md:col-span-2 text-sm text-green-700">{msg}</p>}
        <button disabled={loading} className="md:col-span-2 rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60">{loading ? 'Creating...' : 'Create Batch'}</button>
      </form>
    </DashboardShell>
  );
}
