"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, MessageSquareText, X } from "lucide-react";
import { useEffect, useState } from "react";
import { company } from "@/lib/products";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Logo() {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Image
        src="/logos/Icon.png"
        alt={company.name}
        width={36}
        height={36}
        priority
        className="h-8 w-8 shrink-0 object-contain"
      />
      <span className="truncate text-base font-semibold text-header-fg sm:text-lg">Diganta AI</span>
    </div>
  );
}

function NavLink({
  href,
  children,
  active = false,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
        active
          ? "bg-slate-950 text-white"
          : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-header-fg transition-colors hover:bg-slate-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              className="fixed inset-0 z-40 bg-slate-950/35"
              onClick={() => setIsOpen(false)}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              className="fixed inset-x-3 top-20 z-50 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-950/15 sm:inset-x-4 sm:top-24 sm:p-5"
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between gap-4">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="min-w-0 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  <Logo />
                </Link>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="mt-5 flex flex-col items-start gap-1.5">
                {navItems.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    active={pathname === item.href}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                Explore Products
              </Link>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative z-30 w-full px-3 pt-3 sm:px-4">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border border-slate-200 bg-white/92 px-4 shadow-sm shadow-slate-950/5 backdrop-blur-md sm:h-15 sm:px-5">
        <Link
          href="/"
          className="min-w-0 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
        >
          <Logo />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              active={pathname === item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden min-h-9 items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 lg:inline-flex"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Let&apos;s talk
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
