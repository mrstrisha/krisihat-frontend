import DashboardShell from '@/component/DashboardShell';

const nav = [
  { label: 'Overview', href: '/dashboard/user' },
  { label: 'My Orders', href: '/dashboard/user/orders' },
  { label: 'Payment History', href: '/dashboard/user/payments' },
  { label: 'Profile', href: '/dashboard/profile' },
];

const orders = [
  { batch: 'Rajshahi Himsagar Mango', farm: 'Barind Mango Growers', kg: 10, amount: 1280, status: 'Confirmed', payment: 'Paid' },
  { batch: 'Sundarbans Natural Honey', farm: 'Sundarban Mouals', kg: 2, amount: 1970, status: 'Dispatched', payment: 'Paid' },
  { batch: 'Dinajpur Kataribhog Rice', farm: 'Dinajpur Grain Collective', kg: 20, amount: 2300, status: 'Pending', payment: 'Unpaid' },
];

export default function UserOrders() {
  return (
    <DashboardShell role="User" title="My Orders" subtitle="All your pre-orders with batch, quantity, amount, and live status." navItems={nav}>
      <div className="overflow-x-auto rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#faf7f0] text-[#18210f]">
            <tr>
              <th className="px-5 py-4">Batch</th><th className="px-5 py-4">Farm</th><th className="px-5 py-4">Kg</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Order Status</th><th className="px-5 py-4">Payment</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.batch} className="border-t border-[#ece7d8] text-[#4b5a43]">
                <td className="px-5 py-4 font-medium text-[#18210f]">{o.batch}</td><td className="px-5 py-4">{o.farm}</td><td className="px-5 py-4">{o.kg}</td><td className="px-5 py-4">BDT {o.amount}</td><td className="px-5 py-4">{o.status}</td><td className="px-5 py-4">{o.payment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
