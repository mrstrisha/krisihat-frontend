import DashboardShell from '@/component/DashboardShell';

const nav = [
  { label: 'Overview', href: '/dashboard/user' },
  { label: 'My Orders', href: '/dashboard/user/orders' },
  { label: 'Payment History', href: '/dashboard/user/payments' },
  { label: 'Profile', href: '/dashboard/profile' },
];

const stats = [
  { label: 'Total Orders', value: '12' },
  { label: 'Active Orders', value: '4' },
  { label: 'Total Kg Purchased', value: '86 kg' },
  { label: 'Total Spent', value: 'BDT 14,320' },
];

export default function UserDashboard() {
  return (
    <DashboardShell
      role="User"
      title="Buyer Overview"
      subtitle="Track your pre-orders, payment status, and harvest deliveries from one place."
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
      <div className="mt-6 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">What you can do here</h2>
        <ul className="mt-4 grid gap-3 text-[#4b5a43] md:grid-cols-2">
          <li className="rounded-xl bg-[#faf7f0] p-4">See all your pre-orders and their status (confirmed, dispatched, delivered).</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Check payment history with transaction ID, method, and amount.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Track harvest dates and delivery progress for each batch.</li>
          <li className="rounded-xl bg-[#faf7f0] p-4">Update your profile, delivery address, and contact details.</li>
        </ul>
      </div>
    </DashboardShell>
  );
}
