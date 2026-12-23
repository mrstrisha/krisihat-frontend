'use client';

import Link from 'next/link';
import { useState } from 'react';
import SiteChrome from '@/component/SiteChrome';
import { useAuth } from '@/component/AuthProvider';
import { useToast } from '@/component/ToastProvider';
import { api } from '@/lib/api';

type ChatMessage = { from: 'bot' | 'user'; text: string };

const ideas = [
  { title: 'Harvest recommendations', text: 'Ask for mango, rice, honey, or fish batches by district, budget, and quantity.', prompt: 'Which open harvest batches are best for 10 kg in Dhaka?' },
  { title: 'Storage & recipe tips', text: 'Get simple guidance on how to store produce and use it after delivery.', prompt: 'How should I store fresh mangoes after delivery?' },
  { title: 'Farmer support', text: 'Operators get help writing batch descriptions from their dashboard.', prompt: 'Suggest storage tips for aromatic rice.' },
];

export default function AiAssistantPage() {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: 'bot', text: 'Salam! I am the KrishiHaat Harvest Assistant. Ask me about our live harvest batches, crops, districts, prices, or storage tips.' },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  const send = async (question: string) => {
    const text = question.trim();
    if (!text || busy) return;
    setMessages((prev) => [...prev, { from: 'user', text }]);
    setInput('');
    setBusy(true);
    try {
      const res = await api.post<{ data: { answer: string } }>('/api/ai/assistant', { message: text });
      setMessages((prev) => [...prev, { from: 'bot', text: res.data.answer }]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'AI is unavailable right now';
      setMessages((prev) => [...prev, { from: 'bot', text: `Sorry — ${msg}` }]);
      toast(msg, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SiteChrome>
      <main className="bg-[#faf7f0] px-6 py-14 text-[#18210f]">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8a5a00]">AI Assistant</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">KrishiHaat Harvest Assistant</h1>
          <p className="mt-4 max-w-3xl leading-7 text-[#4b5a43]">
            Powered by Gemini on the server, using live crop and harvest batch data from KrishiHaat. No API key is exposed to the browser.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-3xl border border-[#d9dccf] bg-white p-6 shadow-sm">
              <div className="rounded-2xl bg-[#0C3020] p-6 text-white">
                <p className="text-sm uppercase tracking-[0.2em] text-[#f3d27a]">Live assistant</p>
                <h2 className="mt-2 text-2xl font-semibold">How can I help you today?</h2>
              </div>

              <div className="mt-6 max-h-[460px] space-y-4 overflow-y-auto pr-1">
                {messages.map((m, i) => (
                  <div key={i} className={`rounded-2xl px-4 py-3 text-sm leading-6 whitespace-pre-wrap ${m.from === 'user' ? 'ml-auto max-w-[85%] bg-[#D0840A] text-white' : 'max-w-[90%] bg-[#f3eee2] text-[#18210f]'}`}>
                    {m.text}
                  </div>
                ))}
                {busy && <div className="max-w-[85%] rounded-2xl bg-[#f3eee2] px-4 py-3 text-sm text-[#4b5a43]">Thinking...</div>}
              </div>

              {!loading && !user ? (
                <div className="mt-6 rounded-2xl border border-[#d9dccf] bg-[#faf7f0] p-4 text-sm text-[#4b5a43]">
                  Sign in as a buyer to chat with the assistant.{' '}
                  <Link href="/login?next=/ai-assistant" className="font-semibold text-[#0C3020] underline">Login</Link>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); void send(input); }} className="mt-6 flex gap-3">
                  <input value={input} onChange={(e) => setInput(e.target.value)} disabled={busy} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" placeholder="Ask about crops, batches, prices..." />
                  <button type="submit" disabled={busy || !input.trim()} className="rounded-xl bg-[#0C3020] px-5 py-3 font-semibold text-white disabled:opacity-50">Send</button>
                </form>
              )}
            </div>

            <div className="space-y-4">
              {ideas.map((idea) => (
                <button key={idea.title} type="button" onClick={() => user && void send(idea.prompt)} className="block w-full rounded-2xl border border-[#d9dccf] bg-white p-6 text-left shadow-sm transition hover:border-[#D0840A] disabled:cursor-default">
                  <h3 className="text-xl font-semibold">{idea.title}</h3>
                  <p className="mt-2 leading-7 text-[#4b5a43]">{idea.text}</p>
                  <span className="mt-3 inline-block text-xs font-semibold text-[#8a5a00]">Try: &ldquo;{idea.prompt}&rdquo;</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
