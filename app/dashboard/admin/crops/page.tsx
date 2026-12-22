import DashboardShell from '@/component/DashboardShell';
const nav = [
  { label: 'Overview', href: '/dashboard/admin' },{ label: 'Manage Crops', href: '/dashboard/admin/crops' },{ label: 'Manage Users', href: '/dashboard/admin/users' },{ label: 'All Batches', href: '/dashboard/admin/batches' },{ label: 'Transactions', href: '/dashboard/admin/transactions' },{ label: 'Profile', href: '/dashboard/profile' },
];
const rows = [
  { name: 'Himsagar Mango', category: 'Fruit', season: 'May–July', status: 'Active' },
  { name: 'Kataribhog Rice', category: 'Rice & Grain', season: 'Nov–Jan', status: 'Active' },
  { name: 'Sundarbans Honey', category: 'Honey & Dairy', season: 'Apr–Jun', status: 'Active' },
];
export default function AdminCrops() {
  return (
    <DashboardShell role="Admin" title="Manage Crops" subtitle="Create and manage the master crop list used by operators when posting batches." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Name</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Season</th><th className="px-5 py-4">Status</th></tr></thead><tbody>{rows.map(r=>(<tr key={r.name} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.name}</td><td className="px-5 py-4">{r.category}</td><td className="px-5 py-4">{r.season}</td><td className="px-5 py-4">{r.status}</td></tr>))}</tbody></table></div>
    </DashboardShell>
  );
}
