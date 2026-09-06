"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, Bot, CheckCircle2, FileSearch, Play, Workflow } from "lucide-react"
import { ProductDemoModal } from "@/components/product-demo-modal"
import { Reveal } from "@/components/reveal"
import { products, type Product } from "@/lib/products"

type ProductStory = {
  index: string
  eyebrow: string
  headline: string
  body: string
  accent: string
  soft: string
  border: string
  text: string
  button: string
  icon: typeof Bot
  steps: string[]
}

const productStories: Record<string, ProductStory> = {
  progga: {
    index: "01",
    eyebrow: "Unified AI workspace",
    headline: "Create, analyze, and prepare work from one AI operating surface.",
    body:
      "Progga AI brings chat, document generation, images, presentations, and data workflows into a clean product environment for everyday business work.",
    accent: "#047857",
    soft: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
    button: "bg-emerald-700 text-white hover:bg-emerald-800 focus-visible:ring-emerald-600",
    icon: Bot,
    steps: ["AI Chat", "Documents", "Images", "Presentations", "Data"],
  },
  zentix: {
    index: "02",
    eyebrow: "AI workflow automation",
    headline: "Route business work through AI, review, and action with control.",
    body:
      "Zentix is built for automation workflows where AI assists the process while people stay involved at approval and decision points.",
    accent: "#e63946",
    soft: "bg-[#fef2f3]",
    border: "border-[#e63946]/25",
    text: "text-[#e63946]",
    button: "bg-[#e63946] text-white hover:bg-[#c92f3b] focus-visible:ring-[#e63946]",
    icon: Workflow,
    steps: ["Trigger", "AI analysis", "Human review", "Action", "Delivery"],
  },
  docnexa: {
    index: "03",
    eyebrow: "Document intelligence",
    headline: "Turn documents into structured information people can verify.",
    body:
      "DocNexa supports OCR, Bengali and English understanding, structured extraction, document search, and source-grounded results.",
    accent: "#3f9eb0",
    soft: "bg-[#f1f3f6]",
    border: "border-[#e2e6ec]",
    text: "text-[#1f2f55]",
    button: "bg-[#1f2f55] text-white hover:bg-[#202636] focus-visible:ring-[#3f9eb0]",
    icon: FileSearch,
    steps: ["Upload", "OCR", "Structure", "Search", "Export"],
  },
}

function ProductActions({
  product,
  story,
  onViewDemo,
}: {
  product: Product
  story: ProductStory
  onViewDemo: (product: Product) => void
}) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={() => onViewDemo(product)}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 ${story.border} ${story.soft} ${story.text}`}
      >
        <Play className="h-4 w-4" aria-hidden="true" />
        View demo
      </button>
      <Link
        href={product.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 ${story.button}`}
      >
        Explore product
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

function ProductVisual({ product, story }: { product: Product; story: ProductStory }) {
  const Icon = story.icon

  return (
    <div className="relative overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-2xl shadow-slate-950/10">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
            <Icon className={`h-4 w-4 ${story.text}`} aria-hidden="true" />
          </span>
          <span className="truncate text-xs font-semibold text-slate-600">{product.name}</span>
        </div>
        <span className={`shrink-0 rounded-full ${story.soft} px-2.5 py-1 font-mono text-[10px] font-semibold uppercase ${story.text}`}>
          {story.eyebrow}
        </span>
      </div>

      <div className="relative aspect-[16/10] bg-slate-100">
        <Image
          src={product.image}
          alt={`${product.name} dashboard preview`}
          fill
          sizes="(max-width: 1024px) 92vw, 560px"
          className="object-contain p-3"
        />
      </div>

      <div className="grid grid-cols-5 border-t border-slate-200 bg-white">
        {story.steps.map((step, index) => (
          <div key={step} className="min-w-0 border-r border-slate-200 px-2 py-3 last:border-r-0">
            <span
              className="mx-auto flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-semibold text-white"
              style={{ backgroundColor: story.accent }}
            >
              {index + 1}
            </span>
            <p className="mt-1 truncate text-center text-[10px] font-semibold text-slate-500">{step}</p>
          </div>
        ))}
      </div>

      <div className="absolute left-4 top-16 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg" style={{ backgroundColor: story.accent }}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
    </div>
  )
}

function StoryCopy({ product, story }: { product: Product; story: ProductStory }) {
  return (
    <div>
      <p className={`font-mono text-xs font-semibold uppercase tracking-wider ${story.text}`}>
        {story.index} / {story.eyebrow}
      </p>
      <h3 className="mt-4 max-w-xl text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {product.name}
      </h3>
      <p className="mt-4 max-w-xl text-xl font-medium leading-8 text-slate-900">{story.headline}</p>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">{story.body}</p>
      <div className="mt-6 grid max-w-xl gap-2 sm:grid-cols-2">
        {product.features.slice(0, 4).map((feature) => (
          <div key={feature} className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <CheckCircle2 className={`h-4 w-4 ${story.text}`} aria-hidden="true" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DesktopProductStory({
  activeProduct,
  onViewDemo,
}: {
  activeProduct: Product
  onViewDemo: (product: Product) => void
}) {
  const shouldReduceMotion = useReducedMotion()
  const story = productStories[activeProduct.id]

  return (
    <div className="grid min-h-[520px] items-center gap-10 lg:grid-cols-[0.82fr_1.18fr]">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeProduct.id}-copy`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <StoryCopy product={activeProduct} story={story} />
          <ProductActions product={activeProduct} story={story} onViewDemo={onViewDemo} />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeProduct.id}-visual`}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98, x: -16 }}
          transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductVisual product={activeProduct} story={story} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function MobileProductRow({
  product,
  index,
  onViewDemo,
}: {
  product: Product
  index: number
  onViewDemo: (product: Product) => void
}) {
  const story = productStories[product.id]
  const mediaFirst = index % 2 === 1

  return (
    <Reveal as="article" className="border-t border-slate-200 py-9 first:border-t-0 sm:py-10">
      <div className="grid gap-7">
        <div className={mediaFirst ? "md:order-2" : ""}>
          <StoryCopy product={product} story={story} />
          <ProductActions product={product} story={story} onViewDemo={onViewDemo} />
        </div>
        <div className={mediaFirst ? "md:order-1" : ""}>
          <ProductVisual product={product} story={story} />
        </div>
      </div>
    </Reveal>
  )
}

export function ProductsSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeDemo, setActiveDemo] = useState<Product | null>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return
    if (!window.matchMedia("(min-width: 1024px)").matches) return

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ".product-story-pin",
        start: "top 72px",
        end: () => `+=${Math.round(window.innerHeight * 1.55)}`,
        pin: ".product-story-pin",
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextIndex = Math.min(products.length - 1, Math.floor(self.progress * products.length))
          setActiveIndex(nextIndex)
        },
      })
    }, sectionRef)

    return () => context.revert()
  }, [shouldReduceMotion])

  const activeProduct = products[activeIndex]

  return (
    <section ref={sectionRef} id="products" className="scroll-mt-20 border-b border-border/70 bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-2 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">Product ecosystem</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Three product systems, one practical AI ecosystem.
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-600">
            Diganta AI organizes product capability around real work: creation, automation, and document intelligence.
          </p>
        </Reveal>
      </div>

      <div className="product-story-pin hidden items-center py-8 lg:flex">
        <div className="mx-auto w-full max-w-7xl px-8">
          <DesktopProductStory activeProduct={activeProduct} onViewDemo={setActiveDemo} />
          <div className="mt-2 grid grid-cols-3 gap-3" aria-label="Product story progress">
            {products.map((product, index) => {
              const story = productStories[product.id]
              const active = index === activeIndex

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={active}
                  className={`h-1.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 ${
                    active ? "bg-slate-950" : "bg-slate-200 hover:bg-slate-300"
                  }`}
                  style={active ? { backgroundColor: story.accent } : undefined}
                />
              )
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl px-4 sm:px-6 lg:hidden">
        {products.map((product, index) => (
          <MobileProductRow key={product.id} product={product} index={index} onViewDemo={setActiveDemo} />
        ))}
      </div>

      <ProductDemoModal product={activeDemo} onClose={() => setActiveDemo(null)} />
    </section>
  )
}
