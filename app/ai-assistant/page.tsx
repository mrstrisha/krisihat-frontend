import SiteChrome from '@/component/SiteChrome';

const ideas = [
  { title: 'Harvest recommendations', text: 'Ask for mango, rice, honey, or fish batches by district, budget, and quantity.' },
  { title: 'Storage & recipe tips', text: 'Get simple guidance on how to store produce and use it after delivery.' },
  { title: 'Farmer support', text: 'Operators can get help writing batch descriptions or pricing suggestions.' },
];

export default function AiAssistantPage() {
  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-14 text-[#18210f]">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">AI Assistant</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">KrishiHaat Harvest Assistant</h1>
          <p className="mt-4 max-w-3xl leading-7 text-[#4b5a43]">
            This page is ready for the Gemini-powered assistant. The AI will help buyers find the right harvest batch and help operators with practical farm-to-market guidance.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-3xl border border-[#d9dccf] bg-white p-6 shadow-sm">
              <div className="rounded-2xl bg-[#0C3020] p-6 text-white">
                <p className="text-sm uppercase tracking-[0.2em] text-[#f3d27a]">Assistant preview</p>
                <h2 className="mt-2 text-2xl font-semibold">How can I help you today?</h2>
                <p className="mt-3 text-[#d7e6d8]">Try: “I need 10 kg of good mango in Dhaka this month.”</p>
              </div>
              <div className="mt-6 space-y-4">
                <div className="max-w-[85%] rounded-2xl bg-[#f3eee2] px-4 py-3 text-sm leading-6 text-[#18210f]">
                  I can recommend open harvest batches, explain prices, and share storage tips for your crop.
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl bg-[#D0840A] px-4 py-3 text-sm leading-6 text-white">
                  Show me mango batches available in Rajshahi.
                </div>
                <div className="max-w-[85%] rounded-2xl bg-[#f3eee2] px-4 py-3 text-sm leading-6 text-[#18210f]">
                  I found Rajshahi Himsagar Mango batches. You can pre-order by kg and pay securely before harvest.
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <input className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Ask about crops, batches, prices..." />
                <button type="button" className="rounded-xl bg-[#0C3020] px-5 py-3 font-semibold text-white">Send</button>
              </div>
              <p className="mt-3 text-xs text-[#6a7563]">UI only for now. Gemini API connection will be added on the server later.</p>
            </div>

            <div className="space-y-4">
              {ideas.map((idea) => (
                <div key={idea.title} className="rounded-2xl border border-[#d9dccf] bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-semibold">{idea.title}</h3>
                  <p className="mt-2 leading-7 text-[#4b5a43]">{idea.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
