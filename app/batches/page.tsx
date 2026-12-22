import Image from 'next/image';
import Link from 'next/link';
import SiteChrome from '@/component/SiteChrome';
import { openBatches } from '@/lib/data';

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function BatchesPage() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-14 text-[#18210f]">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">Harvest Batches</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Browse open harvests</h1>
          <p className="mt-4 max-w-2xl leading-7 text-[#4b5a43]">
            Explore upcoming harvests from verified farmer groups. Pick a batch, reserve your quantity, and get fresh produce after harvest.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {openBatches.map((batch) => (
              <article key={batch.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9dccf] bg-white shadow-sm">
                <div className="relative h-56 w-full bg-[#e8efe3]">
                  <Image src={batch.image} alt={batch.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" />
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
                    <Link href={`/batches/${batch.id}`} className="rounded-md bg-[#D0840A] px-4 py-2 text-sm font-semibold text-white hover:brightness-110">View Details</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
