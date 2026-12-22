"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig,type Transition} from "motion/react";
import Image from "next/image";
// import Image from "next/image"; // logo boshanor somoy eta on korben

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Harvest Batches", href: "/harvest-batches" },
  { name: "Ai Assistant", href: "/ai-assistant" },
  { name: "About", href: "/about" },
];

const slide: Transition = { type: "spring", stiffness: 400, damping: 32 };

export default function Navbar() {
  const pathname = usePathname(); // ekhon kon page e achi

  // Log in page e na thakle orange ta Sign Up e thakbe
  const activeAuth = pathname === "/login" ? "/login" : "/signup";

  return (
    <MotionConfig transition={slide} reducedMotion="user">
      <motion.header layoutRoot className="sticky top-0 z-50 w-full bg-black text-white">
        <nav className="flex min-h-[88px] flex-wrap items-center justify-between gap-y-3 px-4 py-3 md:px-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            {/* Logo-r jayga. PNG ta public/logo.png e rekhe nicher line ta on korben */}
            <div className="h-[52px] w-[52px] shrink-0">
              {/* <Image src="/logo.png" alt="KrishiHaat logo" width={52} height={52} /> */}
            </div>
            <Image
  src="/krishihat-logo.png"
  alt="KrishiRhat Logo"
  width={50}
  height={50}
/>
            <span className="text-2xl md:text-3xl">KrishiHaat</span>
          </Link>

          {/* Majher link gula (mobile e niche chole jabe) */}
          <ul className="order-3 flex w-full items-center gap-1 overflow-x-auto md:order-none md:w-auto lg:gap-5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className="relative block whitespace-nowrap rounded-lg px-5 py-2 text-base lg:text-lg"
                  >
                    {/* Sobuj background, click korle slide kore */}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-[#0f2a1d]"
                      />
                    )}
                    <span className="relative">{link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Log in & Sign Up */}
          <div className="flex items-center gap-3">
            {[
              { name: "Log in", href: "/login" },
              { name: "Sign Up", href: "/signup" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative block whitespace-nowrap rounded-md px-6 py-2.5 text-sm"
              >
                {/* Orange background, Log in <-> Sign Up e move kore */}
                {activeAuth === item.href && (
                  <motion.span
                    layoutId="auth-pill"
                    className="absolute inset-0 rounded-md bg-[#d4870f]"
                  />
                )}
                <span className="relative">{item.name}</span>
              </Link>
            ))}
          </div>
        </nav>
      </motion.header>
    </MotionConfig>
  );
}
