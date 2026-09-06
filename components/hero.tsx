import Link from "next/link"
import { ArrowRight, MessageSquareText } from "lucide-react"
import * as motion from "motion/react-client"

import { HeroEcosystemBackground } from "@/components/hero-ecosystem-background"
import { HeroShowcase } from "@/components/hero-showcase"
import { company } from "@/lib/products"

const heroItems = [
  "Progga AI",
  "Zentix",
  "DocNexa",
]

export function Hero() {
  return (
    <section className="hero-section relative overflow-hidden border-b border-border/70 bg-[#f8fafc]">
      <HeroEcosystemBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-6 sm:pb-12 sm:pt-5 lg:px-8 lg:pb-14 lg:pt-6">
        <div className="grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-600 shadow-sm sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="truncate">An AI ecosystem by {company.parentName}</span>
            </span>

            <h1 className="mt-5 max-w-3xl text-balance text-[2.35rem] font-semibold leading-[1.04] tracking-tight text-slate-950 sm:text-5xl lg:text-[4rem]">
              AI products built for real work.
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Diganta AI brings together focused AI products, enterprise implementation, and custom development paths under Mysoft Heaven.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                Discuss an AI Solution
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {heroItems.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <HeroShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
