import Image from 'next/image';
import Link from 'next/link';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Harvest Batches', href: '/batches' },
  { label: 'AI Assistant', href: '/ai-assistant' },
  { label: 'About', href: '/about' },
  { label: 'Login', href: '/login' },
  { label: 'Register', href: '/register' },
];

const cropCategories = [
  'Fruit',
  'Vegetable',
  'Rice & Grain',
  'Fish',
  'Honey & Dairy',
  'Spice',
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#071a12] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/krishihat-logo.png" alt="KrishiHaat logo" width={44} height={44} />
            <div>
              <p className="text-[32px] font-bold leading-none">KrishiHaat</p>
              <p className="mt-2 text-sm text-[#d7e6d8]">Fresh from the farm, fair for everyone.</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#d7e6d8]">
            KrishiHaat connects verified farmer groups with city buyers through harvest pre-orders,
            so farmers earn fairly and buyers get traceable, fresh produce.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:bg-[#D0840A] hover:text-black"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:bg-[#D0840A] hover:text-black"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:bg-[#D0840A] hover:text-black"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .61 5.8 3 3 0 0 0 2.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 0 0 2.11-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-[#F4D58D]">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#d7e6d8]">
            {quickLinks.map((link) => (
              <li key={link.href + link.label}>
                <Link href={link.href} className="transition hover:text-[#D0840A]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-[#F4D58D]">Crop Categories</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#d7e6d8]">
            {cropCategories.map((cat) => (
              <li key={cat}>
                <Link href="/batches" className="transition hover:text-[#D0840A]">
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-[#F4D58D]">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-[#d7e6d8]">
            <li>
              <span className="block text-white">Email</span>
              support@krishihaat.com
            </li>
            <li>
              <span className="block text-white">Phone</span>
              +880 1700-000000
            </li>
            <li>
              <span className="block text-white">Address</span>
              House 12, Road 5, Dhanmondi, Dhaka, Bangladesh
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-6 py-5 text-sm text-[#c9d8ca] md:flex-row">
          <p>© 2026 KrishiHaat. All rights reserved.</p>
          <p>Farm-to-home harvest pre-order platform.</p>
        </div>
      </div>
    </footer>
  );
}
