import DashboardShell from '@/component/DashboardShell';
const nav = [
  { label: 'Overview', href: '/dashboard/admin' },{ label: 'Manage Crops', href: '/dashboard/admin/crops' },{ label: 'Manage Users', href: '/dashboard/admin/users' },{ label: 'All Batches', href: '/dashboard/admin/batches' },{ label: 'Transactions', href: '/dashboard/admin/transactions' },{ label: 'Profile', href: '/dashboard/profile' },
];
const rows = [
  { title: 'Rajshahi Himsagar Mango', operator: 'Barind Mango Growers', crop: 'Himsagar Mango', sold: '1150/2000', status: 'Open' },
  { title: 'Sundarbans Natural Honey', operator: 'Sundarban Mouals', crop: 'Sundarbans Honey', sold: '105/200', status: 'Open' },
  { title: 'Pabna Summer Lychee', operator: 'Ishwardi Fruit Hub', crop: 'Bombai Lychee', sold: '480/800', status: 'Dispatched' },
];
export default function AdminBatches() {
  return (
    <DashboardShell role="Admin" title="All Batches" subtitle="Read-only view of every harvest batch on the platform with status filters." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Batch</th><th className="px-5 py-4">Operator</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Sold/Total kg</th><th className="px-5 py-4">Status</th></tr></thead><tbody>{rows.map(r=>(<tr key={r.title} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.title}</td><td className="px-5 py-4">{r.operator}</td><td className="px-5 py-4">{r.crop}</td><td className="px-5 py-4">{r.sold}</td><td className="px-5 py-4">{r.status}</td></tr>))}</tbody></table></div>
    </DashboardShell>
  );
}
