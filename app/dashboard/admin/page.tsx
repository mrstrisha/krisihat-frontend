import DashboardShell from '@/component/DashboardShell';

const nav = [
  { label: 'Overview', href: '/dashboard/admin' },
  { label: 'Manage Crops', href: '/dashboard/admin/crops' },
  { label: 'Manage Users', href: '/dashboard/admin/users' },
  { label: 'All Batches', href: '/dashboard/admin/batches' },
  { label: 'Transactions', href: '/dashboard/admin/transactions' },
  { label: 'Profile', href: '/dashboard/profile' },
];

const stats = [
  { label: 'Total Users', value: '324' },
  { label: 'Operators (Pending 5)', value: '28' },
  { label: 'Total Batches', value: '67' },
  { label: 'Total Revenue', value: 'BDT 9.8L' },
];

export default function AdminDashboard() {
  return (
    <DashboardShell
      role="Admin"
      title="Platform Analytics"
      subtitle="Monitor users, operators, crops, harvest batches, and payment activity across KrishiHaat."
      navItems={nav}
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm">
            <p className="text-sm text-[#4b5a43]">{s.label}</p>
            <p className="mt-3 text-3xl font-bold text-[#0C3020]">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">What admin manages</h2>
          <ul className="mt-4 space-y-3 text-[#4b5a43]">
            <li className="rounded-xl bg-[#faf7f0] p-4">Crop master data (create, edit, activate/deactivate).</li>
            <li className="rounded-xl bg-[#faf7f0] p-4">Operator verification and user management.</li>
            <li className="rounded-xl bg-[#faf7f0] p-4">All batches and their fulfillment status.</li>
            <li className="rounded-xl bg-[#faf7f0] p-4">All SSLCommerz transactions and platform revenue analytics.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Revenue by Category (sample)</h2>
          <div className="mt-6 space-y-4">
            {[['Fruit', 72], ['Rice & Grain', 54], ['Honey & Dairy', 38], ['Fish', 31], ['Vegetable', 22]].map(([name, val]) => (
              <div key={name as string}>
                <div className="mb-1 flex justify-between text-sm"><span>{name}</span><span>{val}%</span></div>
                <div className="h-3 rounded-full bg-[#ece7d8]"><div className="h-3 rounded-full bg-[#D0840A]" style={{ width: `${val}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
