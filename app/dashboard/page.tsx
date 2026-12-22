import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

const roles = [
  { name: 'User Dashboard', href: '/dashboard/user', desc: 'Browse orders, payment history, and profile as a buyer.' },
  { name: 'Operator Dashboard', href: '/dashboard/operator', desc: 'Manage harvest batches, buyer lists, and batch status.' },
  { name: 'Admin Dashboard', href: '/dashboard/admin', desc: 'Manage crops, users, batches, transactions, and analytics.' },
];

export default function DashboardIndex() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16 text-[#18210f]">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Dashboards</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">3 role-based dashboards</h1>
          <p className="mt-4 max-w-2xl leading-7 text-[#4b5a43]">KrishiHaat has separate dashboards for Buyer (User), Operator, and Admin.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {roles.map((role) => (
              <Link key={role.href} href={role.href} className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D0840A]">
                <h2 className="text-2xl font-semibold">{role.name}</h2>
                <p className="mt-3 leading-7 text-[#4b5a43]">{role.desc}</p>
                <span className="mt-5 inline-block font-semibold text-[#0C3020]">Open →</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
