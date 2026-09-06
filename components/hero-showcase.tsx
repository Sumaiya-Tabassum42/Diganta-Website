"use client"

import Image from "next/image"
import type { CSSProperties } from "react"
import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Bot, FileSearch, Workflow } from "lucide-react"
import { products } from "@/lib/products"

const stageProducts = [
  {
    id: "progga",
    label: "Unified AI workspace",
    accent: "#047857",
    tint: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
    icon: Bot,
    steps: ["Chat", "Documents", "Images", "Presentations"],
    caption: "Create, analyze, and prepare work from one AI environment.",
  },
  {
    id: "zentix",
    label: "AI workflow automation",
    accent: "#e63946",
    tint: "bg-[#fef2f3]",
    border: "border-[#e63946]/25",
    text: "text-[#e63946]",
    icon: Workflow,
    steps: ["Trigger", "AI", "Review", "Action"],
    caption: "Coordinate automation with human control where it matters.",
  },
  {
    id: "docnexa",
    label: "Document intelligence",
    accent: "#3f9eb0",
    tint: "bg-[#fafafa]",
    border: "border-[#e2e6ec]",
    text: "text-[#1f2f55]",
    icon: FileSearch,
    steps: ["Document", "OCR", "Fields", "Search"],
    caption: "Turn files into structured information and source-grounded answers.",
  },
].map((stage) => {
  const product = products.find((item) => item.id === stage.id)

  if (!product) {
    throw new Error(`Missing product data for ${stage.id}`)
  }

  return {
    ...stage,
    name: product.name,
    image: product.image,
  }
})

export function HeroShowcase() {
  const [active, setActive] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const product = stageProducts[active]
  const ProductIcon = product.icon

  useEffect(() => {
    if (shouldReduceMotion) return

    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % stageProducts.length)
    }, 4200)

    return () => window.clearInterval(id)
  }, [shouldReduceMotion])

  const stageStyle = useMemo(
    () => ({
      "--stage-accent": product.accent,
    }) as CSSProperties,
    [product.accent],
  )

  return (
    <div className="relative mx-auto w-full max-w-2xl" style={stageStyle}>
      <div className="relative overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-2xl shadow-slate-950/10">
        <div className="grid border-b border-slate-200 bg-white p-2 sm:grid-cols-3">
          {stageProducts.map((item, index) => {
            const isActive = index === active
            const ItemIcon = item.icon

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={isActive}
                className={`flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stage-accent)] ${
                  isActive ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:bg-white/70 hover:text-slate-800"
                }`}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: item.accent }}
                >
                  <ItemIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate">{item.name}</span>
                  <span className="block truncate text-[10px] font-medium text-slate-500">{item.label}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="relative min-h-[318px] overflow-hidden bg-white p-4 sm:min-h-[362px] sm:p-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "linear-gradient(90deg, rgba(148,163,184,0.13) 1px, transparent 1px), linear-gradient(180deg, rgba(148,163,184,0.13) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
            animate={{ backgroundColor: product.accent }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            style={{ opacity: 0.16 }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid gap-4"
            >
              <div className={`rounded-xl border ${product.border} ${product.tint} p-4`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`font-mono text-xs font-semibold uppercase tracking-wider ${product.text}`}>
                      {product.label}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{product.name}</h3>
                  </div>
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ backgroundColor: product.accent }}
                  >
                    <ProductIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">{product.caption}</p>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-950/10">
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-slate-500">
                    live product preview
                  </span>
                </div>
                <div className="relative aspect-[16/10] bg-slate-50">
                  <Image
                    src={product.image}
                    alt={`${product.name} interface preview`}
                    fill
                    priority={active === 0}
                    sizes="(max-width: 768px) 92vw, 620px"
                    className="object-contain p-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {product.steps.map((step, index) => (
                  <motion.div
                    key={step}
                    initial={false}
                    animate={shouldReduceMotion ? undefined : { y: active === index % stageProducts.length ? -2 : 0 }}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-center text-[10px] font-semibold text-slate-600 shadow-sm"
                  >
                    {step}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
