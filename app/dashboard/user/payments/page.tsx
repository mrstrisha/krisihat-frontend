import DashboardShell from '@/component/DashboardShell';

const nav = [
  { label: 'Overview', href: '/dashboard/user' },
  { label: 'My Orders', href: '/dashboard/user/orders' },
  { label: 'Payment History', href: '/dashboard/user/payments' },
  { label: 'Profile', href: '/dashboard/profile' },
];

const payments = [
  { tran: 'KH-TRX-10021', crop: 'Himsagar Mango', amount: 1280, method: 'bKash', status: 'VALID', date: '2026-05-01' },
  { tran: 'KH-TRX-10022', crop: 'Sundarbans Honey', amount: 1970, method: 'VISA', status: 'VALID', date: '2026-05-03' },
  { tran: 'KH-TRX-10023', crop: 'Kataribhog Rice', amount: 2300, method: 'Nagad', status: 'FAILED', date: '2026-05-05' },
];

export default function UserPayments() {
  return (
    <DashboardShell role="User" title="Payment History" subtitle="Your SSLCommerz transaction records, including valid, failed, and cancelled payments." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]">
            <tr>
              <th className="px-5 py-4">Transaction ID</th><th className="px-5 py-4">Crop</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Method</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.tran} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{p.tran}</td><td className="px-5 py-4">{p.crop}</td><td className="px-5 py-4">BDT {p.amount}</td><td className="px-5 py-4">{p.method}</td><td className="px-5 py-4">{p.status}</td><td className="px-5 py-4">{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
