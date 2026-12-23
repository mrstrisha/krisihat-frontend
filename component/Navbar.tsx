"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, MotionConfig, type Transition } from "motion/react";
import Image from "next/image";
import { useAuth } from "./AuthProvider";
import { useToast } from "./ToastProvider";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Harvest Batches", href: "/batches" },
  { name: "Ai Assistant", href: "/ai-assistant" },
  { name: "About", href: "/about" },
];

const slide: Transition = { type: "spring", stiffness: 400, damping: 32 };

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { toast } = useToast();
  const activeAuth = pathname === "/login" ? "/login" : "/register";

  const dashboardHref =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "operator"
      ? "/dashboard/operator"
      : "/dashboard/user";

  const handleLogout = async () => {
    await logout();
    toast("Logged out successfully", "info");
    router.push("/");
  };

  return (
    <MotionConfig transition={slide} reducedMotion="user">
      <motion.header layoutRoot className="sticky top-0 z-50 w-full bg-black text-white">
        <nav className="flex min-h-[88px] flex-wrap items-center justify-between gap-y-3 px-4 py-3 md:px-12">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/krishihat-logo.png" alt="KrishiHaat logo" width={36} height={36} priority />
            <span className="text-[36px] font-bold leading-none">KrishiHaat</span>
          </Link>

          <ul className="order-3 flex w-full items-center gap-1 overflow-x-auto md:order-none md:w-auto lg:gap-3">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className="relative block whitespace-nowrap rounded-md px-4 py-2 text-[20px] font-semibold"
                  >
                    {active && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-md bg-[#0C3020]" />
                    )}
                    <span className="relative">{link.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {loading ? (
              <span className="px-3 text-sm text-[#c9d8ca]">...</span>
            ) : user ? (
              <>
                <Link href={dashboardHref} className="relative block whitespace-nowrap rounded-md px-4 py-2 text-[18px] font-semibold">
                  {pathname.startsWith("/dashboard") && (
                    <motion.span layoutId="auth-pill" className="absolute inset-0 rounded-md bg-[#D0840A]" />
                  )}
                  <span className="relative">Dashboard</span>
                </Link>
                <span className="hidden rounded-full bg-[#0C3020] px-3 py-1 text-xs font-semibold capitalize text-[#F4D58D] lg:inline">
                  {user.role}
                </span>
                <button type="button" onClick={handleLogout} className="whitespace-nowrap rounded-md border border-[#4b5a43] px-4 py-2 text-[16px] font-semibold hover:bg-[#1b2b20]">
                  Logout
                </button>
              </>
            ) : (
              [{ name: "Login", href: "/login" }, { name: "Register", href: "/register" }].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative block whitespace-nowrap rounded-md px-5 py-2 text-[20px] font-semibold"
                >
                  {activeAuth === item.href && (
                    <motion.span layoutId="auth-pill" className="absolute inset-0 rounded-md bg-[#D0840A]" />
                  )}
                  <span className="relative">{item.name}</span>
                </Link>
              ))
            )}
          </div>
        </nav>
      </motion.header>
    </MotionConfig>
  );
}
