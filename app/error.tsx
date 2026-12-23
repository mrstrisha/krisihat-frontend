'use client';

import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-24 text-center text-[#4b5a43]">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#f0d0d0] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#9a2c2c]">Something went wrong</p>
          <h1 className="mt-3 text-3xl font-bold text-[#18210f]">Could not load this page</h1>
          <p className="mt-4 text-sm">{error.message || 'Please try again in a moment.'}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white">Try again</button>
            <Link href="/" className="rounded-xl border border-[#d9dccf] px-5 py-3 font-semibold text-[#18210f]">Go Home</Link>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
