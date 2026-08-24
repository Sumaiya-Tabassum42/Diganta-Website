import Link from "next/link"
import { ArrowRight, MessageSquareText } from "lucide-react"
import { HeroShowcase } from "@/components/hero-showcase"
import { company } from "@/lib/products"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-white pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.88 0.01 255) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.88 0.01 255) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.96fr_1.04fr] lg:px-8 lg:py-24">
        <div className="text-center lg:text-left">
          <span
            className="hero-enter inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-xs font-medium uppercase text-slate-600 shadow-sm"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            An AI ecosystem by {company.parentName}
          </span>

          <h1
            className="hero-enter mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl md:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            AI products and solutions built for real business workflows.
          </h1>

          <p
            className="hero-enter mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600 lg:mx-0"
            style={{ animationDelay: "240ms" }}
          >
            Diganta AI showcases Mysoft Heaven&apos;s AI product ecosystem, including Progga AI, Zentix, and DocNexa, while opening the door for custom AI development and enterprise AI implementation.
          </p>

          <div
            className="hero-enter mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            style={{ animationDelay: "360ms" }}
          >
            <Link
              href="#products"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 sm:w-auto"
            >
              Explore Our AI Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 sm:w-auto"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Discuss an AI Solution
            </Link>
          </div>

          <div
            className="hero-enter mt-10 grid gap-3 text-left sm:grid-cols-3"
            style={{ animationDelay: "480ms" }}
          >
            {["Progga AI", "Zentix", "DocNexa"].map((name) => (
              <div key={name} className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3 shadow-sm">
                <p className="font-mono text-[11px] font-semibold uppercase text-slate-500">Product</p>
                <p className="mt-1 text-sm font-semibold text-slate-950">{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-enter" style={{ animationDelay: "300ms" }}>
          <HeroShowcase />
        </div>
      </div>
    </section>
  )
}
