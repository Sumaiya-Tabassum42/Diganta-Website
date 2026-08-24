import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Bot, FileText, Layers3, Workflow } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { products, type Product } from "@/lib/products"

export const metadata: Metadata = {
  title: "Products | Diganta AI",
  description:
    "Explore the Diganta AI product ecosystem: Progga AI for unified AI work, Zentix for workflow automation, and DocNexa for document intelligence.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Diganta AI Products",
    description:
      "Compare Progga AI, Zentix, and DocNexa to find the AI product that fits your workflow.",
    url: "/products",
    type: "website",
  },
}

const productDetails: Record<
  string,
  {
    focus: string
    idealFor: string
    accent: string
    icon: typeof Bot
    outcomes: string[]
    useCases: string[]
  }
> = {
  progga: {
    focus: "A unified workspace for teams that need many AI capabilities without jumping between separate tools.",
    idealFor: "Teams creating content, documents, visuals, presentations, and analysis from one governed environment.",
    accent: "emerald",
    icon: Bot,
    outcomes: ["AI chat and writing support", "Document and presentation generation", "Image and data workflows"],
    useCases: ["Draft proposals", "Prepare slide decks", "Analyze sample data"],
  },
  zentix: {
    focus: "An AI automation layer for business processes, content operations, and human-reviewed workflow execution.",
    idealFor: "Operations and editorial teams that need AI-assisted automation with review points before action.",
    accent: "red",
    icon: Workflow,
    outcomes: ["Workflow orchestration", "AI-assisted publishing operations", "CRM and process automation"],
    useCases: ["Route incoming tasks", "Prepare social assets", "Trigger follow-ups"],
  },
  docnexa: {
    focus: "A document intelligence platform for converting business documents into structured, reviewable information.",
    idealFor: "Organizations working with scanned files, bilingual records, document search, and extraction workflows.",
    accent: "teal",
    icon: FileText,
    outcomes: ["OCR and structured extraction", "Human validation workspace", "Searchable document information"],
    useCases: ["Extract table data", "Review field confidence", "Search document archives"],
  },
}

function ProductVisual({ product }: { product: Product }) {
  if (product.id === "progga") {
    return (
      <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-emerald-700">Workspace</span>
          <span className="rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-emerald-700">AI tools</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
          {["Chat", "Documents", "Images", "Slides"].map((item) => (
            <span key={item} className="rounded-md border border-emerald-100 bg-white px-3 py-2">
              {item}
            </span>
          ))}
        </div>
      </div>
    )
  }

  if (product.id === "zentix") {
    return (
      <div className="rounded-lg border border-[#e63946]/30 bg-[#0d1b2a] p-4 text-white">
        <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-semibold">
          {["Trigger", "AI", "Review", "Action"].map((item) => (
            <div
              key={item}
              className={item === "Review" ? "rounded-md bg-[#fef2f3] px-2 py-3 text-[#0d1b2a]" : "rounded-md bg-[#e63946]/20 px-2 py-3"}
            >
              {item}
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-md bg-white/[0.06] px-3 py-2 text-xs text-slate-200">
          Workflow ready for human approval
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-[#e2e6ec] bg-[#fafafa] p-4">
      <div className="grid grid-cols-[0.8fr_auto_1fr] items-center gap-3">
        <div className="rounded-md border border-[#e2e6ec] bg-white p-3">
          <div className="h-2 w-2/3 rounded bg-[#1f2f55]" />
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 rounded bg-[#f1f3f6]" />
            <div className="h-1.5 rounded bg-[#f1f3f6]" />
            <div className="h-1.5 w-4/5 rounded bg-[#f1f3f6]" />
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 text-[#3f9eb0]" aria-hidden="true" />
        <div className="rounded-md border border-[#3f9eb0]/25 bg-white p-3 text-xs text-[#202636]">
          <p className="font-semibold text-[#1f2f55]">Structured result</p>
          <p className="mt-2 text-[#3f9eb0]">Searchable fields</p>
        </div>
      </div>
    </div>
  )
}

function ProductPanel({ product, index }: { product: Product; index: number }) {
  const details = productDetails[product.id]
  const Icon = details.icon
  const theme =
    details.accent === "emerald"
      ? "border-emerald-200 bg-emerald-50/60 text-emerald-700"
      : details.accent === "red"
        ? "border-[#e63946]/25 bg-[#fef2f3] text-[#e63946]"
        : "border-[#e2e6ec] bg-[#fafafa] text-[#1f2f55]"

  return (
    <Reveal as="article" delay={index * 110} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm shadow-slate-950/5">
      <div className="grid gap-0 lg:grid-cols-[0.95fr_1.25fr]">
        <div className="relative min-h-64 overflow-hidden bg-slate-100">
          <Image
            src={product.image}
            alt={`${product.name} interface preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div className="p-6 sm:p-8">
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${theme}`}>
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {product.category}
          </div>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950">{product.name}</h2>
          <p className="mt-3 text-base font-semibold leading-7 text-slate-800">{product.tagline}</p>
          <p className="mt-4 text-sm leading-7 text-slate-600">{details.focus}</p>
          <p className="mt-3 text-sm leading-7 text-slate-600">{details.idealFor}</p>

          <ProductVisual product={product} />

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-950">Key capabilities</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {details.outcomes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-950">Useful for</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {details.useCases.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
          >
            Explore {product.name}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white pt-28">
        <section className="border-b border-border/70 bg-slate-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Product ecosystem
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                AI products built around real work.
              </h1>
              <p className="mt-6 text-pretty text-base leading-8 text-slate-300 sm:text-lg">
                Diganta AI brings together focused products for creation, automation, and document intelligence, backed by Mysoft Heaven (BD) Ltd.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-b border-border/70 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Product overview
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Choose the product that matches the workflow.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Progga AI supports everyday AI work, Zentix helps orchestrate business automation, and DocNexa turns documents into structured information.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:px-8">
            {products.map((product, index) => (
              <ProductPanel key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>

        <section className="border-t border-border/70 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Product selection
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Not sure where to start?
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Start with the work you need to improve: creation and AI assistance, automation and process control, or document processing and search.
              </p>
            </Reveal>
            <Reveal delay={120} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5">
              <div className="space-y-4 text-sm text-slate-700">
                <p><strong className="text-slate-950">Progga AI:</strong> multi-capability AI workspace.</p>
                <p><strong className="text-slate-950">Zentix:</strong> AI-assisted workflow automation.</p>
                <p><strong className="text-slate-950">DocNexa:</strong> document intelligence and extraction.</p>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Discuss the right product
                <Layers3 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
