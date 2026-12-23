import SiteChrome from '@/component/SiteChrome';

export default function Loading() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-24 text-center text-[#4b5a43]">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#d9dccf] border-t-[#D0840A]" />
        <p className="mt-5 text-lg font-medium">Loading KrishiHaat...</p>
      </main>
    </SiteChrome>
  );
}
