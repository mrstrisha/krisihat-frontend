import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

export default function LoginPage() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-[#d9dccf] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Welcome back</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">Login</h1>
          <p className="mt-3 text-sm leading-6 text-[#4b5a43]">Login to manage your orders, batches, or admin panel.</p>

          <form className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Email</span>
              <input type="email" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[#18210f]">Password</span>
              <input type="password" className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Enter password" />
            </label>
            <button type="button" className="w-full rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110">Login</button>
          </form>

          <p className="mt-6 text-sm text-[#4b5a43]">
            New here? <Link href="/register" className="font-semibold text-[#0C3020] underline">Create an account</Link>
          </p>
        </div>
      </main>
    </SiteChrome>
  );
}
