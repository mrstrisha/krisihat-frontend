import DashboardShell from '@/component/DashboardShell';
const nav = [
  { label: 'Overview', href: '/dashboard/admin' },{ label: 'Manage Crops', href: '/dashboard/admin/crops' },{ label: 'Manage Users', href: '/dashboard/admin/users' },{ label: 'All Batches', href: '/dashboard/admin/batches' },{ label: 'Transactions', href: '/dashboard/admin/transactions' },{ label: 'Profile', href: '/dashboard/profile' },
];
const rows = [
  { name: 'Abdul Karim', email: 'karim@farm.com', role: 'Operator', district: 'Rajshahi', verified: 'Verified' },
  { name: 'Mina Akter', email: 'mina@buyer.com', role: 'User', district: 'Dhaka', verified: '-' },
  { name: 'Rafiqul Islam', email: 'rafiq@farm.com', role: 'Operator', district: 'Pabna', verified: 'Pending' },
];
export default function AdminUsers() {
  return (
    <DashboardShell role="Admin" title="Manage Users" subtitle="View users, filter by role, and verify or unverify operator accounts." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Name</th><th className="px-5 py-4">Email</th><th className="px-5 py-4">Role</th><th className="px-5 py-4">District</th><th className="px-5 py-4">Verification</th></tr></thead><tbody>{rows.map(r=>(<tr key={r.email} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.name}</td><td className="px-5 py-4">{r.email}</td><td className="px-5 py-4">{r.role}</td><td className="px-5 py-4">{r.district}</td><td className="px-5 py-4">{r.verified}</td></tr>))}</tbody></table></div>
    </DashboardShell>
  );
}
