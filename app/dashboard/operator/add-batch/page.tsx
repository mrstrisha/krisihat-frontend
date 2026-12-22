import DashboardShell from '@/component/DashboardShell';

const nav = [
  { label: 'Overview', href: '/dashboard/operator' },
  { label: 'Add Batch', href: '/dashboard/operator/add-batch' },
  { label: 'My Batches', href: '/dashboard/operator/my-batches' },
  { label: 'Profile', href: '/dashboard/profile' },
];

export default function AddBatchPage() {
  return (
    <DashboardShell role="Operator" title="Add Harvest Batch" subtitle="Post a new upcoming harvest batch for buyers to pre-order." navItems={nav}>
      <form className="grid gap-4 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm md:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm font-medium">Crop</span><select className="w-full rounded-xl border border-[#d9dccf] px-4 py-3"><option>Himsagar Mango</option><option>Kataribhog Rice</option><option>Bombai Lychee</option></select></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Harvest Date</span><input type="date" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Title</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="Rajshahi Himsagar Mango, early harvest" /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Description</span><textarea className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" rows={4} placeholder="Describe quality, farm, packing..." /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">District</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="Rajshahi" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Image URL</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="https://..." /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Total Kg</span><input type="number" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="2000" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Price per Kg (BDT)</span><input type="number" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="120" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Minimum Order (kg)</span><input type="number" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="5" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Delivery Charge (BDT)</span><input type="number" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="80" /></label>
        <button type="button" className="md:col-span-2 rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110">Create Batch (UI only)</button>
      </form>
    </DashboardShell>
  );
}
