import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';

export default async function PaymentSuccess({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string; tranId?: string; refund?: string; message?: string }>;
}) {
  const sp = await searchParams;
  const refundPending = sp.refund === 'pending';

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-16">
        <div className={`mx-auto max-w-xl rounded-3xl border bg-white p-8 text-center shadow-sm ${refundPending ? 'border-[#ecd9a8]' : 'border-[#cfe3d3]'}`}>
          <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${refundPending ? 'text-[#8a5a00]' : 'text-[#0C3020]'}`}>
            {refundPending ? 'Refund Pending' : 'Payment Successful'}
          </p>
          <h1 className="mt-3 text-4xl font-bold text-[#18210f]">
            {refundPending ? 'Batch sold out before reservation' : 'Your pre-order is confirmed'}
          </h1>
          <p className="mt-4 text-[#4b5a43]">
            {refundPending
              ? 'Your payment reached us, but the last kilograms were reserved just before yours. No kg was deducted; a refund is pending.'
              : 'SSLCommerz validated your transaction and your order has been confirmed with atomic kg reservation.'}
          </p>
          {sp.message && <p className="mt-3 text-sm text-[#b45309]">{sp.message}</p>}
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
