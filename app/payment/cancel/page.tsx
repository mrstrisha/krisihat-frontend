import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

export default async function PaymentCancel({ searchParams }: { searchParams: Promise<{ orderId?: string }> }) {
  const sp = await searchParams;
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#ecd9a8] bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Payment Cancelled</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">You cancelled the payment</h1>
          <p className="mt-4 text-[#4b5a43]">The order was not confirmed. You can return to the batch and place it again.</p>
          <p className="mt-4 text-sm text-[#4b5a43]">Order ID: {sp.orderId || '-'}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/batches" className="rounded-xl bg-[#0C3020] px-5 py-3 font-semibold text-white">Back to Batches</Link>
            <Link href="/" className="rounded-xl border border-[#d9dccf] px-5 py-3 font-semibold text-[#18210f]">Home</Link>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
