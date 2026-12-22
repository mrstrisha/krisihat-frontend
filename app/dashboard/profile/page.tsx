import DashboardShell from '@/component/DashboardShell';

const nav = [
  { label: 'User Dashboard', href: '/dashboard/user' },
  { label: 'Operator Dashboard', href: '/dashboard/operator' },
  { label: 'Admin Dashboard', href: '/dashboard/admin' },
  { label: 'Profile', href: '/dashboard/profile' },
];

export default function ProfilePage() {
  return (
    <DashboardShell
      role="User"
      title="Profile"
      subtitle="Update your name, photo, phone, district, address, and farm name (for operators). Email and role stay read-only."
      navItems={nav}
    >
      <form className="grid max-w-3xl gap-4 rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm md:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm font-medium">Full Name</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" defaultValue="Demo User" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Email (read-only)</span><input className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" defaultValue="demo@krishihaat.com" readOnly /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">Phone</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" defaultValue="+880 1700-000000" /></label>
        <label className="block"><span className="mb-2 block text-sm font-medium">District</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" defaultValue="Dhaka" /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Address</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" defaultValue="Dhanmondi, Dhaka" /></label>
        <label className="block md:col-span-2"><span className="mb-2 block text-sm font-medium">Farm / Group Name (Operator only)</span><input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3" placeholder="Barind Mango Growers" /></label>
        <button type="button" className="rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110 md:col-span-2">Save Profile (UI only)</button>
      </form>
    </DashboardShell>
  );
}
