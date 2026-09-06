import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { company, products } from "@/lib/products"

const bottomLinks = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#07111f] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1fr_0.72fr] md:items-end">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              <Image
                src="/logos/Icon.png"
                alt={company.name}
                width={42}
                height={42}
                className="h-10 w-10 object-contain"
              />
              <span className="text-lg font-semibold">Diganta AI</span>
            </Link>
            <p className="mt-4 max-w-2xl text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              AI products built for real work.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm font-semibold text-slate-200">Have an AI problem worth solving?</p>
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Let&apos;s talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-7 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-[0.75fr_1fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">Products</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {products.map((product) => (
                <a
                  key={product.id}
                  href={product.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 text-sm font-medium text-slate-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  {product.name}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end" aria-label="Footer navigation">
            {bottomLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-8 items-center text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>A product ecosystem by {company.parentName}.</p>
          <p>&copy; {new Date().getFullYear()} {company.parentName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
