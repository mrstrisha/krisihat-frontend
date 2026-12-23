import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteChrome from '@/component/SiteChrome';
import PreOrderForm from '@/component/PreOrderForm';
import { API_BASE } from '@/lib/api';

type Batch = {
  _id: string;
  title: string;
  cropName: string;
  category: string;
  image: string;
  district: string;
  harvestDate: string;
  pricePerKg: number;
  availableKg: number;
  totalKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  farmName: string;
  operatorName: string;
  status: 'open' | 'dispatched' | 'delivered' | 'cancelled';
  description: string;
};

async function getBatch(id: string): Promise<Batch | null> {
  try {
    const res = await fetch(`${API_BASE}/api/batches/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date to be announced';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const batch = await getBatch(id);
  if (!batch) return { title: 'Batch not found | KrishiHaat' };
  return {
    title: `${batch.title} | KrishiHaat`,
    description: `${batch.cropName} from ${batch.district}, ${batch.farmName}. BDT ${batch.pricePerKg}/kg, ${batch.availableKg} kg available.`,
  };
}

export default async function BatchDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const batch = await getBatch(id);
  if (!batch) notFound();

  const soldKg = batch.totalKg - batch.availableKg;
  const soldPercent = Math.min(100, Math.max(0, (soldKg / batch.totalKg) * 100));
  const harvestPassed = new Date(batch.harvestDate).getTime() < new Date().setHours(0, 0, 0, 0);
  const isSoldOut = batch.availableKg <= 0;
  const canOrder = batch.status === 'open' && !isSoldOut && !harvestPassed;

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-10 text-[#18210f]">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#4b5a43]">
            <Link href="/" className="hover:text-[#0C3020]">Home</Link>
            <span>/</span>
            <Link href="/batches" className="hover:text-[#0C3020]">Harvest Batches</Link>
            <span>/</span>
            <span className="text-[#18210f]">{batch.cropName}</span>
          </div>

          <div className="grid gap-8 xl:grid-cols-[1.2fr_.8fr]">
            <div>
              <div className="overflow-hidden rounded-3xl border border-[#d9dccf] bg-white shadow-sm">
                <div className="relative h-[320px] w-full bg-[#e8efe3] md:h-[480px]">
                  <Image src={batch.image || '/Frame01.png'} alt={batch.title} fill className="object-cover" sizes="(max-width: 1280px) 100vw, 60vw" priority />
                  <div className="absolute left-4 top-4 flex gap-2">
                    <span className="rounded-full bg-[#0C3020] px-3 py-1 text-xs font-semibold text-white">{batch.category}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${canOrder ? 'bg-[#D0840A] text-white' : 'bg-[#7a2e2e] text-white'}`}>
                      {isSoldOut ? 'Sold Out' : batch.status === 'open' ? 'Open' : batch.status}
                    </span>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a00]">{batch.cropName}</p>
                  <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">{batch.title}</h1>
                  <p className="mt-5 max-w-3xl leading-8 text-[#4b5a43]">{batch.description}</p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-2xl bg-[#faf7f0] p-4"><p className="text-sm text-[#6a7563]">District</p><p className="mt-1 text-lg font-semibold">{batch.district}</p></div>
                    <div className="rounded-2xl bg-[#faf7f0] p-4"><p className="text-sm text-[#6a7563]">Harvest date</p><p className="mt-1 text-lg font-semibold">{formatDate(batch.harvestDate)}</p></div>
                    <div className="rounded-2xl bg-[#faf7f0] p-4"><p className="text-sm text-[#6a7563]">Price per kg</p><p className="mt-1 text-lg font-semibold text-[#0C3020]">BDT {batch.pricePerKg}</p></div>
                    <div className="rounded-2xl bg-[#faf7f0] p-4"><p className="text-sm text-[#6a7563]">Minimum order</p><p className="mt-1 text-lg font-semibold">{batch.minOrderKg} kg</p></div>
                    <div className="rounded-2xl bg-[#faf7f0] p-4"><p className="text-sm text-[#6a7563]">Delivery charge</p><p className="mt-1 text-lg font-semibold">BDT {batch.deliveryCharge}</p></div>
                    <div className="rounded-2xl bg-[#faf7f0] p-4"><p className="text-sm text-[#6a7563]">Availability</p><p className="mt-1 text-lg font-semibold">{batch.availableKg} / {batch.totalKg} kg left</p></div>
                  </div>

                  <div className="mt-8">
                    <div className="mb-2 flex items-center justify-between text-sm text-[#4b5a43]">
                      <span>{soldKg} kg sold</span>
                      <span>{batch.availableKg} kg available</span>
                    </div>
                    <div className="h-3 rounded-full bg-[#ece7d8]">
                      <div className="h-3 rounded-full bg-[#0C3020]" style={{ width: `${soldPercent}%` }} />
                    </div>
                  </div>

                  <div className="mt-8 rounded-2xl border border-[#d9dccf] p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8a5a00]">Operator</p>
                    <div className="mt-3 grid gap-4 sm:grid-cols-3">
                      <div><p className="text-sm text-[#6a7563]">Farm / Group</p><p className="font-semibold">{batch.farmName}</p></div>
                      <div><p className="text-sm text-[#6a7563]">Operator</p><p className="font-semibold">{batch.operatorName}</p></div>
                      <div><p className="text-sm text-[#6a7563]">Location</p><p className="font-semibold">{batch.district}, Bangladesh</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {!canOrder ? (
                <div className="rounded-3xl border border-[#e7c9c9] bg-white p-6 shadow-sm">
                  <h2 className="text-2xl font-bold text-[#7a2e2e]">Pre-order unavailable</h2>
                  <p className="mt-3 leading-7 text-[#4b5a43]">
                    {isSoldOut && 'This batch is sold out.'}
                    {!isSoldOut && harvestPassed && 'The harvest date has passed, so this batch is closed for pre-order.'}
                    {!isSoldOut && !harvestPassed && batch.status !== 'open' && `This batch is currently ${batch.status}.`}
                  </p>
                  <Link href="/batches" className="mt-5 inline-flex rounded-md bg-[#0C3020] px-5 py-3 font-semibold text-white">Browse other batches</Link>
                </div>
              ) : (
                <PreOrderForm
                  batchId={batch._id}
                  pricePerKg={batch.pricePerKg}
                  minOrderKg={batch.minOrderKg}
                  availableKg={batch.availableKg}
                  deliveryCharge={batch.deliveryCharge}
                />
              )}

              <div className="rounded-3xl border border-[#d9dccf] bg-[#0C3020] p-6 text-white shadow-sm">
                <h3 className="text-xl font-semibold text-[#F4D58D]">How pre-order works</h3>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#d7e6d8]">
                  <li>1. Choose quantity (kg) and place your pre-order.</li>
                  <li>2. Pay securely through SSLCommerz sandbox.</li>
                  <li>3. Server validates payment and atomically reserves your quantity.</li>
                  <li>4. Operator dispatches after harvest and delivers to you.</li>
                </ul>
                <p className="mt-4 text-xs text-[#c9d8ca]">Your quantity is reserved only after a validated payment, so batches are never oversold.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
