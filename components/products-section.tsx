"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, BarChart3, Bot, CheckCircle2, FileText, Play, Workflow } from "lucide-react"
import { ProductDemoModal } from "@/components/product-demo-modal"
import { Reveal } from "@/components/reveal"
import { products, type Product } from "@/lib/products"

type ProductShowcase = {
  positioning: string
  explanation: string
  capabilities: string[]
  demoNotes: string[]
  cta: string
  accent: {
    eyebrow: string
    border: string
    glow: string
    surface: string
    button: string
    softButton: string
    dot: string
  }
}

const showcaseContent: Record<string, ProductShowcase> = {
  progga: {
    positioning: "A unified AI workspace for everyday organizational work.",
    explanation:
      "Progga AI brings multiple AI-powered workflows into one environment so teams can create, analyze, and work with documents, images, presentations, data, and AI conversations from a single platform.",
    capabilities: ["AI Chat", "Documents", "Image Generation", "Presentations", "Data Analysis"],
    demoNotes: ["Choose a service", "Run a sample prompt", "Watch credits decrease"],
    cta: "Explore Product",
    accent: {
      eyebrow: "text-emerald-700",
      border: "border-emerald-200/80",
      glow: "bg-emerald-400/14",
      surface: "from-emerald-50 via-white to-slate-50",
      button: "bg-emerald-700 text-white hover:bg-emerald-800 focus-visible:ring-emerald-600",
      softButton: "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
      dot: "bg-emerald-500",
    },
  },
  zentix: {
    positioning: "AI-powered automation for content and business workflows.",
    explanation:
      "Zentix demonstrates structured automation patterns for teams that need AI-assisted generation, review, workflow orchestration, and publishing support.",
    capabilities: ["Automated News Publishing", "Social Photo Cards", "AI Workflow Automation", "CRM Automation", "Human Review"],
    demoNotes: ["Select a workflow", "Review live states", "Preview generated outputs"],
    cta: "Explore Product",
    accent: {
      eyebrow: "text-[#e63946]",
      border: "border-[#e63946]/25",
      glow: "bg-[#e63946]/14",
      surface: "from-[#fef2f3] via-white to-slate-50",
      button: "bg-[#e63946] text-white hover:bg-[#c92f3b] focus-visible:ring-[#e63946]",
      softButton: "border-[#e63946]/25 bg-[#fef2f3] text-[#0d1b2a] hover:bg-[#f9dfe2]",
      dot: "bg-[#e63946]",
    },
  },
  docnexa: {
    positioning: "Document intelligence for complex business records.",
    explanation:
      "DocNexa helps organizations process complex Bengali and English documents, extract structured information, review results, export outputs, and search inside document content.",
    capabilities: ["OCR Processing", "Structured Extraction", "Output Switching", "Document Search", "Review Workflow"],
    demoNotes: ["Upload sample PDF", "Process and extract", "Search document answers"],
    cta: "Explore Product",
    accent: {
      eyebrow: "text-[#1f2f55]",
      border: "border-[#e2e6ec]",
      glow: "bg-[#3f9eb0]/14",
      surface: "from-[#fafafa] via-white to-[#f1f3f6]",
      button: "bg-[#1f2f55] text-white hover:bg-[#202636] focus-visible:ring-[#3f9eb0]",
      softButton: "border-[#e2e6ec] bg-[#fafafa] text-[#1f2f55] hover:bg-[#f1f3f6]",
      dot: "bg-[#3f9eb0]",
    },
  },
}

function ProductSimulationPreview({ product }: { product: Product }) {
  if (product.id === "progga") {
    return (
      <div className="h-full bg-slate-950 p-4 text-white">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Progga AI Workspace</p>
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-200">5000 credits</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[Bot, FileText, Workflow, BarChart3, Play, CheckCircle2].map((Icon, index) => (
            <div key={index} className="rounded-lg border border-white/10 bg-white/[0.05] p-3">
              <Icon className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <div className="mt-6 h-2 w-16 rounded bg-white/20" />
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-50">
          Select service, run prompt, preview generated result.
        </div>
      </div>
    )
  }

  if (product.id === "zentix") {
    return (
      <div className="h-full bg-gradient-to-br from-[#0d1b2a] via-[#15263a] to-[#0d1b2a] p-4 text-white">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Zentix Automation Console</p>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase text-[#fef2f3]">Multi-node</span>
        </div>
        <div className="mt-4 grid gap-2">
          {["Source", "AI Router", "Human Review", "Asset Prep", "Publish"].map((step, index) => (
            <div key={step} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-2.5">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${index < 3 ? "bg-[#e63946] text-white" : "bg-white/10 text-slate-300"}`}>
                {index < 2 ? <CheckCircle2 className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span className="text-sm text-slate-200">{step}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-[#e63946]/20 bg-[#e63946]/10 p-3">
          <div className="h-2 w-2/3 rounded bg-[#fef2f3]/80" />
          <div className="mt-2 h-2 w-full rounded bg-white/20" />
          <div className="mt-2 h-2 w-4/5 rounded bg-white/20" />
        </div>
      </div>
    )
  }

  return (
    <div className="h-full bg-[#fafafa] p-4 text-[#202636]">
      <p className="text-sm font-semibold text-[#1f2f55]">DocNexa Document Intelligence</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-[#e2e6ec] bg-white p-4 text-[#202636]">
          <div className="h-3 w-2/3 rounded bg-slate-300" />
          <div className="mt-3 h-3 w-full rounded bg-[#f1f3f6]" />
          <div className="mt-3 h-20 rounded border border-[#e2e6ec] bg-[#f1f3f6]" />
        </div>
        <div className="rounded-lg border border-[#3f9eb0]/25 bg-white p-4 text-sm text-[#202636]">
          <p className="font-semibold text-[#1f2f55]">Structured Result</p>
          <p className="mt-3 text-[#202636]">Total revenue: BDT 12,450,000</p>
          <p className="mt-2 text-[#3f9eb0]">Source: page 2, table 3</p>
        </div>
      </div>
    </div>
  )
}

function ProductStory({
  product,
  index,
  onViewDemo,
}: {
  product: Product
  index: number
  onViewDemo: (product: Product) => void
}) {
  const showcase = showcaseContent[product.id]
  const mediaFirst = index % 2 === 1

  if (!showcase) return null

  return (
    <Reveal
      as="article"
      delay={120}
      className={`relative overflow-hidden rounded-lg border bg-gradient-to-br p-5 shadow-sm shadow-slate-950/5 sm:p-7 lg:p-8 ${showcase.accent.border} ${showcase.accent.surface}`}
    >
      <div aria-hidden="true" className={`absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl ${showcase.accent.glow}`} />
      <div className="relative grid min-w-0 items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        <div className={`min-w-0 ${mediaFirst ? "lg:order-2" : ""}`}>
          <div className={`inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase ${showcase.accent.eyebrow}`}>
            <span className={`h-2 w-2 rounded-full ${showcase.accent.dot}`} aria-hidden="true" />
            {product.category}
          </div>
          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{product.name}</h3>
          <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed text-slate-900">{showcase.positioning}</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">{showcase.explanation}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {showcase.capabilities.map((capability) => (
              <li key={capability} className="flex min-w-0 items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${showcase.accent.eyebrow}`} aria-hidden="true" />
                <span>{capability}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onViewDemo(product)}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${showcase.accent.softButton}`}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              View Demo
            </button>
            <Link
              href={product.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Explore ${product.name} on its official website`}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${showcase.accent.button}`}
            >
              {showcase.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Reveal delay={220} className={`min-w-0 ${mediaFirst ? "lg:order-1" : ""}`}>
          <div className={`overflow-hidden rounded-lg border bg-white shadow-2xl shadow-slate-950/10 ${showcase.accent.border}`}>
            <div className="flex min-w-0 items-center gap-2 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="ml-2 truncate font-mono text-[10px] font-medium uppercase text-slate-500 sm:ml-3">
                frontend demo simulation
              </span>
            </div>
            <div className="aspect-[16/10] bg-slate-950">
              <ProductSimulationPreview product={product} />
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {showcase.demoNotes.map((note) => (
              <div key={note} className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600">
                {note}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Reveal>
  )
}

export function ProductsSection() {
  const [activeDemo, setActiveDemo] = useState<Product | null>(null)

  return (
    <section id="products" className="relative scroll-mt-24 overflow-hidden border-b border-border/70 bg-white py-14 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.88 0.01 255) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.88 0.01 255) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">Product ecosystem</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            AI Products Built for Real Work
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg">
            Three focused AI products, each with a lightweight interactive demo that shows the product workflow without calling real APIs.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:mt-12 lg:gap-8">
          {products.map((product, index) => (
            <ProductStory key={product.id} product={product} index={index} onViewDemo={setActiveDemo} />
          ))}
        </div>
      </div>
      <ProductDemoModal product={activeDemo} onClose={() => setActiveDemo(null)} />
    </section>
  )
}
