import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

const messages: Record<string, string> = {
  'order-not-found': 'We could not find the order linked to this transaction.',
};

export default async function PaymentFail({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string; tranId?: string; message?: string }>;
}) {
  const sp = await searchParams;
  const detail = sp.message ? messages[sp.message] || sp.message : '';

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#f0d0d0] bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#9a2c2c]">Payment Failed</p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">Payment could not be completed</h1>
          <p className="mt-4 text-[#4b5a43]">
            No quantity was reserved and no order was confirmed. You can go back to the batch and try again.
          </p>
          {detail && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-[#9a2c2c]">{detail}</p>}
          <div className="mt-6 rounded-2xl bg-[#f3eee2] p-4 text-left text-sm text-[#18210f]">
            <p><span className="font-semibold">Order ID:</span> {sp.orderId || '-'}</p>
            {sp.tranId && <p className="mt-2"><span className="font-semibold">Transaction ID:</span> {sp.tranId}</p>}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/batches" className="rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white">Try Again</Link>
            <Link href="/dashboard/user/orders" className="rounded-xl border border-[#d9dccf] px-5 py-3 font-semibold text-[#18210f]">My Orders</Link>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
