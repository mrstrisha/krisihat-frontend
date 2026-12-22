import DashboardShell from '@/component/DashboardShell';

const nav = [
  { label: 'Overview', href: '/dashboard/operator' },
  { label: 'Add Batch', href: '/dashboard/operator/add-batch' },
  { label: 'My Batches', href: '/dashboard/operator/my-batches' },
  { label: 'Profile', href: '/dashboard/profile' },
];

const batches = [
  { title: 'Rajshahi Himsagar Mango', crop: 'Himsagar Mango', sold: '1150/2000 kg', price: 120, status: 'Open' },
  { title: 'Pabna Summer Lychee', crop: 'Bombai Lychee', sold: '480/800 kg', price: 180, status: 'Dispatched' },
  { title: 'Jessore Summer Vegetables', crop: 'Seasonal Vegetables', sold: '1000/1000 kg', price: 60, status: 'Delivered' },
];

export default function MyBatchesPage() {
  return (
    <DashboardShell role="Operator" title="My Batches" subtitle="Manage your posted harvest batches, see sold quantity, and update status." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]">
            <tr><th className="px-5 py-4">Title</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Sold / Total</th><th className="px-5 py-4">Price/kg</th><th className="px-5 py-4">Status</th></tr>
          </thead>
          <tbody>
            {batches.map((b) => (
              <tr key={b.title} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{b.title}</td><td className="px-5 py-4">{b.crop}</td><td className="px-5 py-4">{b.sold}</td><td className="px-5 py-4">BDT {b.price}</td><td className="px-5 py-4">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
