import DashboardShell from '@/component/DashboardShell';
const nav = [
  { label: 'Overview', href: '/dashboard/admin' },{ label: 'Manage Crops', href: '/dashboard/admin/crops' },{ label: 'Manage Users', href: '/dashboard/admin/users' },{ label: 'All Batches', href: '/dashboard/admin/batches' },{ label: 'Transactions', href: '/dashboard/admin/transactions' },{ label: 'Profile', href: '/dashboard/profile' },
];
const rows = [
  { tran: 'KH-TRX-10021', buyer: 'mina@buyer.com', operator: 'karim@farm.com', crop: 'Himsagar Mango', amount: 1280, method: 'bKash', status: 'VALID' },
  { tran: 'KH-TRX-10022', buyer: 'sajid@buyer.com', operator: 'mizan@farm.com', crop: 'Sundarbans Honey', amount: 1970, method: 'VISA', status: 'VALID' },
  { tran: 'KH-TRX-10023', buyer: 'rina@buyer.com', operator: 'shamsul@farm.com', crop: 'Kataribhog Rice', amount: 2300, method: 'Nagad', status: 'FAILED' },
];
export default function AdminTransactions() {
  return (
    <DashboardShell role="Admin" title="Transactions" subtitle="All SSLCommerz payment records across the platform. Total valid revenue is shown for admin monitoring." navItems={nav}>
      <div className="mb-4 rounded-2xl border border-[#d9dccf] bg-white p-5 shadow-sm"><p className="text-sm text-[#4b5a43]">Total valid revenue</p><p className="mt-2 text-3xl font-bold text-[#0C3020]">BDT 980,000</p></div>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="bg-[#faf7f0]"><tr><th className="px-5 py-4">Tran ID</th><th className="px-5 py-4">Buyer</th><th className="px-5 py-4">Operator</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Method</th><th className="px-5 py-4">Status</th></tr></thead><tbody>{rows.map(r=>(<tr key={r.tran} className="border-t border-[#ece7d8] text-[#4b5a43]"><td className="px-5 py-4 font-medium text-[#18210f]">{r.tran}</td><td className="px-5 py-4">{r.buyer}</td><td className="px-5 py-4">{r.operator}</td><td className="px-5 py-4">{r.crop}</td><td className="px-5 py-4">BDT {r.amount}</td><td className="px-5 py-4">{r.method}</td><td className="px-5 py-4">{r.status}</td></tr>))}</tbody></table></div>
    </DashboardShell>
  );
}
