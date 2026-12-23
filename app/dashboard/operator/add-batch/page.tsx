'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardShell from '@/component/DashboardShell';
import ProtectedRoute from '@/component/ProtectedRoute';
import { useAuth } from '@/component/AuthProvider';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

const nav = [
  { label: 'Overview', href: '/dashboard/operator' },
  { label: 'Add Batch', href: '/dashboard/operator/add-batch' },
  { label: 'My Batches', href: '/dashboard/operator/my-batches' },
  { label: 'Profile', href: '/dashboard/profile' },
];
type Crop = { _id: string; name: string; category: string; image?: string; isActive?: boolean };
type FormState = {
  cropId: string;
  title: string;
  description: string;
  district: string;
  harvestDate: string;
  pricePerKg: number;
  totalKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  image: string;
  farmName: string;
  operatorName: string;
};

const defaultDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().slice(0, 10);
};

function AddBatchForm() {
  const router = useRouter();
  const { user } = useAuth();
  const { toast } = useToast();
  const [crops, setCrops] = useState<Crop[]>([]);
  const [form, setForm] = useState<FormState>({
    cropId: '', title: '', description: '', district: user?.district || 'Rajshahi',
    harvestDate: defaultDate(), pricePerKg: 120, totalKg: 500, minOrderKg: 5,
    deliveryCharge: 80, image: '', farmName: user?.farmName || '', operatorName: user?.name || '',
  });
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    api.get<{ data: Crop[] }>('/api/crops?active=true')
      .then((r) => {
        const active = r.data || [];
        setCrops(active);
        setForm((f) => ({ ...f, cropId: f.cropId || (active[0]?._id || '') }));
      })
      .catch((e: unknown) => toast(e instanceof Error ? e.message : 'Failed to load crops', 'error'));
  }, [toast]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }));
  const selectedCrop = crops.find((c) => c._id === form.cropId);

  const generateDescription = async () => {
    setAiLoading(true);
    try {
      const res = await api.post<{ data: { answer: string } }>('/api/ai/description', {
        cropName: selectedCrop?.name || '',
        district: form.district,
        harvestDate: form.harvestDate,
      });
      set('description', res.data.answer);
      toast('AI description generated', 'success');
    } catch (e: unknown) {
      toast(e instanceof Error ? e.message : 'AI request failed', 'error');
    } finally {
      setAiLoading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/api/batches', { ...form, image: form.image || selectedCrop?.image || '' });
      toast('Batch created successfully!', 'success');
      router.push('/dashboard/operator/my-batches');
    } catch (e: unknown) {
      toast(e instanceof Error ? e.message : 'Failed to create batch', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell role="Operator" title="Add Harvest Batch" subtitle="Post a new upcoming harvest batch for buyers to pre-order." navItems={nav}>
      {!user?.isVerified && (
        <div className="mb-4 rounded-2xl border border-[#f0d48a] bg-[#fff8df] p-4 text-sm text-[#7a5600]">
          Pending admin verification — batch creation will fail until an admin verifies your operator account.
        </div>
      )}
      <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm md:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm font-medium">Crop</span>
          <select required className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" value={form.cropId} onChange={(e) => set('cropId', e.target.value)}>
            <option value="">Select a crop</option>
            {crops.map((c) => <option key={c._id} value={c._id}>{c.name} ({c.category})</option>)}
          </select>
        </label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Harvest Date</span><input type="date" value={form.harvestDate} onChange={(e) => set('harvestDate', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" required /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Title</span><input required value={form.title} onChange={(e) => set('title', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="Rajshahi Himsagar Mango, early harvest" /></label>
        <label className="block md:col-span-2">
          <div className="mb-2 flex items-center justify-between"><span className="text-sm font-medium">Description</span>
            <button type="button" onClick={generateDescription} disabled={aiLoading || !form.cropId} className="rounded-lg bg-[#0C3020] px-3 py-1 text-xs font-semibold text-white disabled:opacity-50">{aiLoading ? 'Writing...' : 'Generate with AI'}</button>
          </div>
          <textarea value={form.description} onChange={(e) => set('description', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" rows={4} placeholder="Describe quality, farm, packing..." />
        </label>
        <label className="block"><span className="mb-2 block text-sm font-medium">District</span><input required value={form.district} onChange={(e) => set('district', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Image URL / public path</span><input value={form.image} onChange={(e) => set('image', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="/Frame01.png (defaults to crop image)" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Farm / Group Name</span><input value={form.farmName} onChange={(e) => set('farmName', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Operator Name</span><input value={form.operatorName} onChange={(e) => set('operatorName', e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Total Kg</span><input type="number" min={1} value={form.totalKg} onChange={(e) => set('totalKg', Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" required /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Price per Kg (BDT)</span><input type="number" min={1} value={form.pricePerKg} onChange={(e) => set('pricePerKg', Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" required /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Minimum Order (kg)</span><input type="number" min={1} value={form.minOrderKg} onChange={(e) => set('minOrderKg', Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Delivery Charge (BDT)</span><input type="number" min={0} value={form.deliveryCharge} onChange={(e) => set('deliveryCharge', Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        <button disabled={loading || !form.cropId} className="md:col-span-2 rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60">{loading ? 'Creating...' : 'Create Batch'}</button>
      </form>
    </DashboardShell>
  );
}

export default function AddBatchPage() {
  return <ProtectedRoute role="operator"><AddBatchForm /></ProtectedRoute>;
}
