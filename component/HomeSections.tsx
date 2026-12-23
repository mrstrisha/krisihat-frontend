'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { categories } from '@/lib/data';
import { API_BASE } from '@/lib/api';

type Batch = { _id: string; title: string; cropName: string; category: string; image: string; district: string; harvestDate: string; pricePerKg: number; availableKg: number; minOrderKg: number; farmName: string; };

const steps = [
  { no: '01', title: 'Choose a Harvest', text: 'Browse open harvest batches by crop, district, and harvest date.' },
  { no: '02', title: 'Pre-order in kg', text: 'Reserve the exact quantity you need before the crop is picked.' },
  { no: '03', title: 'Pay Securely', text: 'Confirm your pre-order with secure online payment.' },
  { no: '04', title: 'Get It Delivered', text: 'Receive fresh produce after harvest, straight from the source.' },
];
const trustPoints = [
  { title: 'Fair price for farmers', text: 'Farmers get paid before harvest and keep more of what they earn.' },
  { title: 'Traceable produce', text: 'Know the farm, district, harvest date, and operator behind every batch.' },
  { title: 'Fresh after harvest', text: 'Pre-orders reduce waste and help deliver produce at peak freshness.' },
];
function formatDate(value: string) { return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }

export default function HomeSections() {
  const [openBatches, setOpenBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/api/batches?status=open&sort=harvest-asc&limit=6`, { signal: controller.signal, cache: 'no-store' })
      .then((r) => {
        if (!r.ok) throw new Error('Backend is not responding');
        return r.json();
      })
      .then((j) => setOpenBatches((j.batches || []).slice(0, 6)))
      .catch((e: unknown) => {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : 'Could not load batches');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);
  return (
    <>
      <section className="bg-[#faf7f0] px-6 py-16 text-[#18210f]">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Open Harvest Batches</p>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">Reserve the season&apos;s best produce</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#4b5a43]">Pre-order directly from verified farmer groups. These batches are open now and ready for reservation.</p>
            </div>
            <Link href="/batches" className="inline-flex w-fit items-center gap-2 rounded-md bg-[#0C3020] px-6 py-3 font-semibold text-white transition hover:bg-[#134230]">View all batches <span aria-hidden="true">→</span></Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {openBatches.map((batch, index) => (
              <motion.article key={batch._id} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.06 }} className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
                <div className="relative h-56 w-full bg-[#e8efe3]">
                  <Image src={batch.image || '/Frame01.png'} alt={batch.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#0C3020] px-3 py-1 text-xs font-semibold text-white">{batch.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#8a5a00]">{batch.cropName}</p>
                      <h3 className="mt-1 text-xl font-bold leading-snug text-[#18210f]">{batch.title}</h3>
                    </div>
                    <p className="shrink-0 rounded-md bg-[#fff4d6] px-3 py-1 text-sm font-bold text-[#8a5a00]">BDT {batch.pricePerKg}/kg</p>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[#4b5a43]">
                    <p><span className="block text-[#18210f]">District</span>{batch.district}</p>
                    <p><span className="block text-[#18210f]">Harvest</span>{formatDate(batch.harvestDate)}</p>
                    <p><span className="block text-[#18210f]">Available</span>{batch.availableKg} kg</p>
                    <p><span className="block text-[#18210f]">Farm</span>{batch.farmName}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="text-sm text-[#4b5a43]">Min. order {batch.minOrderKg} kg</p>
                    <Link href={`/batches/${batch._id}`} className="inline-flex items-center rounded-md bg-[#D0840A] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110">View Details</Link>
                  </div>
                </div>
              </motion.article>
            ))}
            {loading && <div className="col-span-full rounded-2xl border border-[#d9dccf] bg-white p-8 text-[#4b5a43]">Loading open harvest batches...</div>}
            {!loading && error && <div className="col-span-full rounded-2xl border border-red-200 bg-red-50 p-8 text-[#9a2c2c]">Could not load live batches ({error}). Make sure the backend is running.</div>}
            {!loading && !error && openBatches.length === 0 && <div className="col-span-full rounded-2xl border border-[#d9dccf] bg-white p-8 text-[#4b5a43]">No open batches right now. Start the backend and run <code className="rounded bg-[#faf7f0] px-2 py-1">POST /api/seed</code> for demo data.</div>}
          </div>
        </div>
      </section>

      <section className="bg-[#0C3020] px-6 py-16 text-white">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f3d27a]">How KrishiHaat Works</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">From farm harvest to your home</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div key={step.no} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.08 }} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-[#D0840A]">{step.no}</p>
                <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-7 text-[#d7e6d8]">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3eee2] px-6 py-16 text-[#18210f]">
        <div className="mx-auto grid max-w-[1400px] gap-10 xl:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Crops in Season</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Built around real local harvests</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#4b5a43]">KrishiHaat supports seasonal crops across Bangladesh—from mango and lychee to rice, honey, fish, and spices.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <div key={cat} className="rounded-xl border border-[#d9dccf] bg-white px-5 py-5 shadow-sm">
                  <p className="text-lg font-semibold">{cat}</p>
                  <p className="mt-2 text-sm leading-6 text-[#4b5a43]">Explore verified harvest batches in this category.</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-[#18210f] p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f3d27a]">Why Buy From Farmers</p>
            <h3 className="mt-3 text-3xl font-bold">A fairer food chain for everyone</h3>
            <div className="mt-8 space-y-6">
              {trustPoints.map((point) => (
                <div key={point.title} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                  <h4 className="text-xl font-semibold text-[#F4D58D]">{point.title}</h4>
                  <p className="mt-2 leading-7 text-[#d7e6d8]">{point.text}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-8 inline-flex rounded-md border border-[#D0840A] px-5 py-3 font-semibold text-[#F4D58D] transition hover:bg-[#D0840A] hover:text-black">Learn how it works</Link>
          </div>
        </div>
      </section>
    </>
  );
}
