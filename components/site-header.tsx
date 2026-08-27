"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageSquareText, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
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
    <div className="flex items-center gap-3">
      <Image
        src="https://res.cloudinary.com/dtppvn1sq/image/upload/v1786593118/Diganta_Logo_Favicon_wc2qjf.png"
        alt={company.name}
        width={40}
        height={40}
        priority
        className="h-10 w-10"
      />
      <span className="text-xl font-semibold text-header-fg">Diganta AI</span>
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
      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
        active
          ? "bg-slate-950 text-white"
          : "text-slate-800 hover:bg-slate-100 hover:text-slate-950"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({
  href,
  children,
  onClick,
  active = false,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-10 w-fit items-center rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
        active
          ? "bg-slate-950 text-white shadow-sm shadow-slate-950/15"
          : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const checkboxRef = useRef<HTMLInputElement | null>(null);
  const pathname = usePathname();

  const syncOpenState = () => {
    setIsOpen(Boolean(checkboxRef.current?.checked));
  };

  const closeMenu = () => {
    if (checkboxRef.current) {
      checkboxRef.current.checked = false;
    }
    setIsOpen(false);
  };

  const toggleMenuFromKeyboard = (event: React.KeyboardEvent<HTMLLabelElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!checkboxRef.current) return;
    checkboxRef.current.checked = !checkboxRef.current.checked;
    syncOpenState();
  };

  const closeMenuFromKeyboard = (event: React.KeyboardEvent<HTMLLabelElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    closeMenu();
  };

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <input
        ref={checkboxRef}
        id={menuId}
        type="checkbox"
        className="peer sr-only"
        onChange={syncOpenState}
      />

      <label
        htmlFor={menuId}
        role="button"
        tabIndex={0}
        onKeyDown={toggleMenuFromKeyboard}
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-header-fg transition-colors hover:bg-slate-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
      >
        <Menu className="pointer-events-none h-5 w-5" />
      </label>

      <label
        htmlFor={menuId}
        aria-label="Close menu overlay"
        className="fixed inset-0 z-40 hidden bg-slate-950/35 peer-checked:block"
      />

      <div
        id="mobile-navigation-panel"
        role="dialog"
        aria-modal="true"
        className="fixed inset-x-3 top-20 z-50 pointer-events-none -translate-y-2 rounded-2xl border border-slate-200 bg-white p-4 opacity-0 shadow-2xl shadow-slate-950/15 transition-all duration-200 ease-out peer-checked:pointer-events-auto peer-checked:translate-y-0 peer-checked:opacity-100 sm:inset-x-4 sm:top-24 sm:p-5"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="min-w-0 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <Logo />
          </Link>

          <label
            htmlFor={menuId}
            role="button"
            tabIndex={0}
            onKeyDown={closeMenuFromKeyboard}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 shadow-sm transition hover:bg-slate-100 active:scale-95 active:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <X className="pointer-events-none h-5 w-5" />
          </label>
        </div>

        <nav className="mt-5 flex flex-col items-start gap-1.5 text-base font-medium">
          {navItems.map((item) => (
            <MobileNavLink
              key={item.href}
              href={item.href}
              active={pathname === item.href}
              onClick={closeMenu}
            >
              {item.label}
            </MobileNavLink>
          ))}
        </nav>

        <Link
          href="/products"
          onClick={closeMenu}
          className="mt-5 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-slate-950/15 transition-colors hover:bg-slate-800 active:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
        >
          <MessageSquareText
            className="pointer-events-none h-4 w-4"
            aria-hidden="true"
          />
          Explore Products
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative z-30 w-full px-4 pt-4">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 shadow-lg shadow-slate-950/10 sm:px-6 lg:rounded-full lg:bg-white/90 lg:shadow-slate-950/5 lg:backdrop-blur-md">
        <Link
          href="/"
          className="transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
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
            href="/products"
            className="hidden min-h-10 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 lg:inline-flex"
          >
            <MessageSquareText
              className="pointer-events-none h-4 w-4"
              aria-hidden="true"
            />
            Explore Products
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
