'use client';

import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';
import { useAuth } from '@/component/AuthProvider';
import ProtectedRoute from '@/component/ProtectedRoute';

const roles = [
  { name: 'User Dashboard', href: '/dashboard/user', desc: 'Browse orders, payment history, and profile as a buyer.' },
  { name: 'Operator Dashboard', href: '/dashboard/operator', desc: 'Manage harvest batches, buyer lists, and batch status.' },
  { name: 'Admin Dashboard', href: '/dashboard/admin', desc: 'Manage crops, users, batches, transactions, and analytics.' },
];

function DashboardIndex() {
  const { user } = useAuth();
  const primary = user?.role === 'admin' ? '/dashboard/admin' : user?.role === 'operator' ? '/dashboard/operator' : '/dashboard/user';

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16 text-[#18210f]">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Dashboards</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">3 role-based dashboards</h1>
          <p className="mt-4 max-w-2xl leading-7 text-[#4b5a43]">
            Signed in as <strong>{user?.name}</strong> ({user?.role}). Your role decides which dashboard you can open.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {roles.map((role) => {
              const allowed = user?.role === 'admin' || user?.role === role.name.split(' ')[0].toLowerCase();
              return (
                <div key={role.href} className={`rounded-2xl border bg-white p-6 shadow-sm ${allowed ? 'border-[#d9dccf]' : 'border-[#ece7d8] opacity-60'}`}>
                  <h2 className="text-2xl font-semibold">{role.name}</h2>
                  <p className="mt-3 leading-7 text-[#4b5a43]">{role.desc}</p>
                  {allowed ? (
                    <Link href={role.href} className="mt-5 inline-block font-semibold text-[#0C3020] underline">
                      {role.href === primary ? 'Open your dashboard' : 'Open'}
                    </Link>
                  ) : (
                    <p className="mt-5 text-xs text-[#8a5a00]">Requires {role.name.split(' ')[0].toLowerCase()} role</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}

export default function DashboardIndexPage() {
  return <ProtectedRoute><DashboardIndex /></ProtectedRoute>;
}
