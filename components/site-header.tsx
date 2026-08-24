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
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-header-fg transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
      >
        <Menu className="h-5 w-5" />
      </button>
      {isOpen ? (
        <button
          aria-label="Close menu overlay"
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      ) : null}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-80 max-w-[86vw] transform bg-white p-6 shadow-xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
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
        <nav className="mt-10 flex flex-col gap-2 text-base font-medium">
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
    <header className="fixed top-0 z-30 w-full px-4 pt-4">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border border-slate-200 bg-white/90 px-5 shadow-lg shadow-slate-950/5 backdrop-blur-md sm:px-6">
        <Link href="/" className="transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">
          <Logo />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} active={pathname === item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="hidden min-h-10 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 md:inline-flex"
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
