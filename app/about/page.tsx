import SiteChrome from '@/component/SiteChrome';

const steps = [
  { title: 'Choose a Harvest', detail: 'Buyers browse open batches posted by verified farmer groups and cooperatives.' },
  { title: 'Pre-order in kg', detail: 'Buyers reserve the quantity they need before the crop is picked.' },
  { title: 'Pay Securely', detail: 'SSLCommerz handles payment so the farmer gets confirmed demand early.' },
  { title: 'Get It Delivered', detail: 'After harvest, the operator dispatches and delivers the order to the buyer.' },
];

export default function AboutPage() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-14 text-[#18210f]">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">About KrishiHaat</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">A fairer farm-to-home marketplace</h1>
          <p className="mt-5 max-w-3xl leading-8 text-[#4b5a43]">
            KrishiHaat is a farm-to-home harvest pre-order platform for Bangladesh. Verified farmer groups post upcoming harvest batches, and city buyers can reserve produce before it is picked. This reduces middlemen, gives farmers better prices, and helps buyers get fresh, traceable food.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
                <p className="text-3xl font-bold text-[#D0840A]">0{i + 1}</p>
                <h2 className="mt-4 text-2xl font-semibold">{step.title}</h2>
                <p className="mt-3 leading-7 text-[#4b5a43]">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl bg-[#0C3020] p-6 text-white">
              <h3 className="text-xl font-semibold text-[#F4D58D]">For Buyers</h3>
              <p className="mt-3 leading-7 text-[#d7e6d8]">Browse open harvests, pre-order in kg, pay securely, and track delivery status.</p>
            </div>
            <div className="rounded-2xl bg-[#0C3020] p-6 text-white">
              <h3 className="text-xl font-semibold text-[#F4D58D]">For Operators</h3>
              <p className="mt-3 leading-7 text-[#d7e6d8]">Verified farmer groups can post batches, manage orders, and update harvest fulfillment.</p>
            </div>
            <div className="rounded-2xl bg-[#0C3020] p-6 text-white">
              <h3 className="text-xl font-semibold text-[#F4D58D]">For Admin</h3>
              <p className="mt-3 leading-7 text-[#d7e6d8]">Admins manage crops, verify operators, monitor transactions, and view platform analytics.</p>
            </div>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
