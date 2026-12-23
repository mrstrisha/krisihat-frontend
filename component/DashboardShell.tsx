'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { useToast } from './ToastProvider';

type NavItem = { label: string; href: string };

export default function DashboardShell({
  role,
  title,
  subtitle,
  navItems,
  children,
}: {
  role: 'User' | 'Operator' | 'Admin';
  title: string;
  subtitle: string;
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    toast('Logged out successfully', 'info');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#f3eee2] text-[#18210f]">
      <div className="border-b border-[#d9dccf] bg-[#0C3020] text-white">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/krishihat-logo.png" alt="KrishiHaat logo" width={34} height={34} />
            <span className="text-[30px] font-bold leading-none">KrishiHaat</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-medium text-[#d7e6d8] hover:text-white">Back to Home</Link>
            <div className="rounded-full bg-[#D0840A] px-3 py-1 text-sm font-semibold text-white">{role}</div>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{user?.name || role}</p>
              <p className="text-xs text-[#d7e6d8]">{user?.email || ''}</p>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#F4D58D] font-bold text-[#18210f]">
              {(user?.name || role)[0].toUpperCase()}
            </div>
            <button type="button" onClick={handleLogout} className="rounded-lg border border-[#d7e6d8] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#D0840A]">
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-6 px-6 py-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-[#d9dccf] bg-white p-4 shadow-sm">
          <p className="px-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a5a00]">Dashboard Menu</p>
          <nav className="mt-4 space-y-1">
            {navItems.map((item) => {
              const active =
                item.href === '/dashboard/profile'
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-xl px-3 py-3 text-sm font-medium transition ${
                    active
                      ? 'bg-[#0C3020] text-white'
                      : 'text-[#18210f] hover:bg-[#f3eee2] hover:text-[#0C3020]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 rounded-xl bg-[#0C3020] p-4 text-sm text-[#d7e6d8]">
            <p className="font-semibold text-white">Role: {role}</p>
            <p className="mt-2 leading-6">
              {role === 'Operator' && !user?.isVerified
                ? 'Your operator account is pending admin verification. Post batches after verification.'
                : 'All actions here are secured with your session and role on the server.'}
            </p>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a00]">{role} Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">{title}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-[#4b5a43]">{subtitle}</p>
          </div>
          <div className="mt-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
