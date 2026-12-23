'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import SiteChrome from '@/component/SiteChrome';
import { useToast } from '@/component/ToastProvider';
import { API_BASE, ApiPaginated } from '@/lib/api';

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
  minOrderKg: number;
  farmName: string;
};

const categories = ['All', 'Fruit', 'Vegetable', 'Rice & Grain', 'Fish', 'Honey & Dairy', 'Spice'];
const PAGE_SIZE = 9;

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function BatchesPage() {
  const { toast } = useToast();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [districts, setDistricts] = useState<string[]>(['All']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [district, setDistrict] = useState('All');
  const [sort, setSort] = useState('harvest-asc');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // District options come from all open batches on the server.
  useEffect(() => {
    const params = new URLSearchParams({ status: 'open', limit: '50' });
    fetch(`${API_BASE}/api/batches?${params.toString()}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((j: ApiPaginated<Batch[]>) => {
        const all = j.batches || [];
        setDistricts(['All', ...Array.from(new Set(all.map((b) => b.district).filter(Boolean)))]);
      })
      .catch(() => {});
  }, []);

  const load = useCallback(async () => {
    const params = new URLSearchParams({
      status: 'open',
      sort,
      page: String(page),
      limit: String(PAGE_SIZE),
    });
    if (category !== 'All') params.set('category', category);
    if (district !== 'All') params.set('district', district);
    if (search.trim()) params.set('search', search.trim());

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/batches?${params.toString()}`, { cache: 'no-store' });
      const json: ApiPaginated<Batch[]> & { message?: string } = await res.json();
      if (!res.ok) throw new Error(json.message || 'Failed to load batches');
      setBatches(json.batches || []);
      setTotal(json.total || 0);
      setTotalPages(Math.max(1, json.totalPages || 1));
      setError('');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to load batches';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [search, category, district, sort, page, toast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void load();
    }, 200);
    return () => clearTimeout(timer);
  }, [load]);

  const changeFilter = (setter: (v: string) => void, value: string) => {
    setter(value);
    setPage(1);
  };

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-14 text-[#18210f]">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Harvest Batches</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Browse open harvests</h1>
          <p className="mt-4 max-w-2xl leading-7 text-[#4b5a43]">
            Explore upcoming harvests from verified farmer groups. Search, filter, and sort on the server, then reserve your quantity with SSLCommerz.
          </p>

          <div className="mt-8 grid gap-3 rounded-2xl border border-[#d9dccf] bg-white p-4 shadow-sm md:grid-cols-4">
            <input value={search} onChange={(e) => changeFilter(setSearch, e.target.value)} placeholder="Search crop, title, district..." className="rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
            <select value={category} onChange={(e) => changeFilter(setCategory, e.target.value)} className="rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
              {categories.map((c) => <option key={c} value={c}>{c === 'All' ? 'All categories' : c}</option>)}
            </select>
            <select value={district} onChange={(e) => changeFilter(setDistrict, e.target.value)} className="rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
              {districts.map((d) => <option key={d} value={d}>{d === 'All' ? 'All districts' : d}</option>)}
            </select>
            <select value={sort} onChange={(e) => changeFilter(setSort, e.target.value)} className="rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
              <option value="harvest-asc">Sort: Harvest date (soonest)</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Sort: Price low to high</option>
              <option value="price-desc">Sort: Price high to low</option>
            </select>
          </div>

          {!loading && !error && (
            <p className="mt-4 text-sm text-[#4b5a43]">
              Showing {batches.length} of {total} open batch{total === 1 ? '' : 'es'} (page {page} of {totalPages})
            </p>
          )}

          {error && <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}. Make sure the backend is running.</div>}

          {loading ? (
            <div className="mt-10 rounded-2xl border border-[#d9dccf] bg-white p-8 text-[#4b5a43] shadow-sm">Loading batches...</div>
          ) : batches.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#d9dccf] bg-white p-8 text-[#4b5a43] shadow-sm">
              No open batches match your filters. Try clearing search or selecting another district, or seed demo data via <code>POST /api/seed</code>.
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {batches.map((batch) => (
                <article key={batch._id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
                  <div className="relative h-56 w-full bg-[#e8efe3]">
                    <Image src={batch.image || '/Frame01.png'} alt={batch.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#0C3020] px-3 py-1 text-xs font-semibold text-white">{batch.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm font-medium text-[#8a5a00]">{batch.cropName}</p>
                    <h2 className="mt-1 text-xl font-bold leading-snug">{batch.title}</h2>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[#4b5a43]">
                      <p><span className="block text-[#18210f]">District</span>{batch.district}</p>
                      <p><span className="block text-[#18210f]">Harvest</span>{formatDate(batch.harvestDate)}</p>
                      <p><span className="block text-[#18210f]">Price</span>BDT {batch.pricePerKg}/kg</p>
                      <p><span className="block text-[#18210f]">Available</span>{batch.availableKg} kg</p>
                    </div>
                    <p className="mt-4 text-sm text-[#4b5a43]">Farm: {batch.farmName}</p>
                    <div className="mt-6 flex items-center justify-between gap-4">
                      <span className="text-sm text-[#4b5a43]">Min. {batch.minOrderKg} kg</span>
                      <Link href={`/batches/${batch._id}`} className="rounded-md bg-[#D0840A] px-4 py-2 text-sm font-semibold text-white hover:brightness-110">View Details</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button type="button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded-xl border border-[#d9dccf] bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40">Previous</button>
              <span className="text-sm font-medium">Page {page} / {totalPages}</span>
              <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="rounded-xl border border-[#d9dccf] bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40">Next</button>
            </div>
          )}
        </div>
      </main>
    </SiteChrome>
  );
}
