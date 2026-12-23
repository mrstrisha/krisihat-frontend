import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

export default async function PaymentSuccess({ searchParams }: { searchParams: Promise<{ orderId?: string; tranId?: string }> }) {
  const sp = await searchParams;
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#cfe3d3] bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#0C3020]">Payment Successful</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">Your pre-order is confirmed</h1>
          <p className="mt-4 text-[#4b5a43]">Payment was validated and your order has been confirmed.</p>
          <div className="mt-6 rounded-2xl bg-[#f3eee2] p-4 text-left text-sm text-[#18210f]">
            <p><span className="font-semibold">Order ID:</span> {sp.orderId || '-'}</p>
            <p className="mt-2"><span className="font-semibold">Transaction ID:</span> {sp.tranId || '-'}</p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard/user/orders" className="rounded-xl bg-[#0C3020] px-5 py-3 font-semibold text-white">Go to My Orders</Link>
            <Link href="/batches" className="rounded-xl border border-[#d9dccf] px-5 py-3 font-semibold text-[#18210f]">Browse Batches</Link>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
