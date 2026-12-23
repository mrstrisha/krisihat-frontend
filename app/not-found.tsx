import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

export default function NotFound() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-24 text-center text-[#4b5a43]">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#d9dccf] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">404</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">Page or batch not found</h1>
          <p className="mt-4 leading-7">The page you are looking for does not exist, or the harvest batch link has changed.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/batches" className="rounded-xl bg-[#0C3020] px-5 py-3 font-semibold text-white">Browse Batches</Link>
            <Link href="/" className="rounded-xl border border-[#d9dccf] px-5 py-3 font-semibold text-[#18210f]">Go Home</Link>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
