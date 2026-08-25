"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, MessageSquareText, X } from "lucide-react"
import { useEffect, useState } from "react"
import { company } from "@/lib/products"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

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
  )
}

function NavLink({
  href,
  children,
  onClick,
  active = false,
}: {
  href: string
  children: React.ReactNode
  onClick?: () => void
  active?: boolean
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
        active
          ? "bg-slate-950 text-white"
          : "text-slate-800 hover:bg-slate-100 hover:text-slate-950"
      }`}
    >
      {children}
    </Link>
  )
}

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-header-fg transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
      >
        <Menu className="h-5 w-5" />
      </button>
      {isOpen ? (
        <button
          aria-label="Close menu overlay"
          className="fixed inset-0 z-40 bg-slate-950/35"
          onClick={() => setIsOpen(false)}
        />
      ) : null}
      <div
        id="mobile-navigation-panel"
        className={`fixed inset-x-4 top-24 z-50 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-950/15 transition-all duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/" onClick={() => setIsOpen(false)}>
            <Logo />
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-6 flex flex-col gap-2 text-base font-medium">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} active={pathname === item.href} onClick={() => setIsOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link
          href="/products"
          onClick={() => setIsOpen(false)}
          className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          Explore Products
        </Link>
      </div>
    </div>
  )
}

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="relative z-50 w-full px-4 pt-4">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 shadow-lg shadow-slate-950/10 sm:px-6 lg:rounded-full lg:bg-white/90 lg:shadow-slate-950/5 lg:backdrop-blur-md">
        <Link href="/" className="transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">
          <Logo />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} active={pathname === item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="hidden min-h-10 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 lg:inline-flex"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Explore Products
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
