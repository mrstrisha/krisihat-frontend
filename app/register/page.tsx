import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

export default function RegisterPage() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#d9dccf] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Join KrishiHaat</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">Register</h1>
          <p className="mt-3 text-sm leading-6 text-[#4b5a43]">Create a buyer or operator account. Admin accounts are not self-registered.</p>

          <form className="mt-8 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Full Name</span>
              <input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Your name" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Email</span>
              <input type="email" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Phone</span>
              <input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="+880..." />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">District</span>
              <select className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
                <option>Dhaka</option><option>Rajshahi</option><option>Dinajpur</option><option>Jessore</option><option>Pabna</option><option>Satkhira</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Account Type</span>
              <select className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
                <option value="user">User (Buyer)</option>
                <option value="operator">Operator (Farmer group)</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Farm / Group Name (Operator)</span>
              <input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Optional for buyers" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Password</span>
              <input type="password" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="At least 6 chars, upper & lower case" />
            </label>
            <button type="button" className="md:col-span-2 rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110">Create account</button>
          </form>

          <p className="mt-6 text-sm text-[#4b5a43]">
            Already have an account? <Link href="/login" className="font-semibold text-[#0C3020] underline">Login</Link>
          </p>
        </div>
      </main>
    </SiteChrome>
  );
}
