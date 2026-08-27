"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowUpRight,
  Bell,
  Bot,
  Check,
  ChevronRight,
  ClipboardCheck,
  Database,
  Download,
  Eye,
  FileJson,
  FileSpreadsheet,
  FileText,
  ImageIcon,
  LineChart,
  Loader2,
  MessageSquareText,
  Newspaper,
  PenLine,
  Presentation,
  RadioTower,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
  UserRoundCheck,
  Workflow,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/products"

type ProductDemoModalProps = {
  product: Product | null
  onClose: () => void
}

const accentMap = {
  progga: {
    text: "text-emerald-300",
    bg: "bg-emerald-500",
    soft: "bg-emerald-500/10",
    border: "border-emerald-400/30",
    button: "bg-emerald-600 hover:bg-emerald-500",
  },
  zentix: {
    text: "text-[#e63946]",
    bg: "bg-[#e63946]",
    soft: "bg-[#fef2f3]",
    border: "border-[#e63946]/30",
    button: "bg-[#e63946] hover:bg-[#c92f3b]",
  },
  docnexa: {
    text: "text-[#3f9eb0]",
    bg: "bg-[#1f2f55]",
    soft: "bg-[#f1f3f6]",
    border: "border-[#e2e6ec]",
    button: "bg-[#1f2f55] hover:bg-[#202636]",
  },
} as const

const proggaServices = [
  {
    id: "chat",
    label: "AI Chat",
    icon: MessageSquareText,
    prompt: "Summarize the project update and draft a clear response.",
    cost: 18,
  },
  {
    id: "documents",
    label: "Documents",
    icon: FileText,
    prompt: "Create a professional project proposal for an AI document processing system.",
    cost: 24,
  },
  {
    id: "images",
    label: "Image Generation",
    icon: ImageIcon,
    prompt: "Generate a clean product visual for a secure AI workspace used by an operations team.",
    cost: 32,
  },
  {
    id: "presentations",
    label: "Presentation",
    icon: Presentation,
    prompt: "Create a presentation about AI adoption in modern businesses.",
    cost: 27,
  },
  {
    id: "data",
    label: "Data Analysis",
    icon: FileSpreadsheet,
    prompt: "Analyze sales-data.csv and summarize the most important performance signals.",
    cost: 21,
  },
  {
    id: "coding",
    label: "Coding",
    icon: PenLine,
    prompt: "Review this helper function and suggest safer error handling.",
    cost: 16,
  },
  {
    id: "research",
    label: "Research",
    icon: Search,
    prompt: "Organize background notes into a compact research brief.",
    cost: 14,
  },
]

const zentixWorkflows = [
  {
    id: "news",
    title: "Automated News Publishing",
    description: "Convert a verified source into a reviewed article and publishing-ready output.",
    icon: Newspaper,
    nodes: ["Source selected", "AI research", "Human review", "Asset preparation", "Published"],
  },
  {
    id: "social-card",
    title: "Social Photo Card Generation",
    description: "Turn article context into a designed social graphic with caption and brand treatment.",
    icon: Share2,
    nodes: ["Article input", "Caption drafted", "Card composed", "Approved"],
  },
  {
    id: "ai-workflow",
    title: "AI Workflow Automation",
    description: "Route an incoming request through AI analysis, review, refinement, and delivery.",
    icon: Workflow,
    nodes: ["New request", "AI analysis", "Human checkpoint", "AI refinement", "Final action"],
  },
  {
    id: "crm",
    title: "CRM Automation",
    description: "Qualify a lead, assign ownership, trigger follow-up, and update the CRM record.",
    icon: Target,
    nodes: ["New lead", "AI qualification", "Team assigned", "Follow-up sent", "CRM updated"],
  },
] as const
const docSteps = ["Uploading", "OCR", "Understanding Layout", "Extracting Structure", "Complete"]

function useDialogKeyboard(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isOpen) return

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const dialog = dialogRef.current
    document.body.style.overflow = "hidden"
    dialog?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
      if (event.key !== "Tab" || !dialog) return

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = "auto"
      window.removeEventListener("keydown", onKeyDown)
      previous?.focus()
    }
  }, [isOpen, onClose])

  return dialogRef
}

export function ProductDemoModal({ product, onClose }: ProductDemoModalProps) {
  const isOpen = Boolean(product)
  const dialogRef = useDialogKeyboard(isOpen, onClose)
  const accent = product ? accentMap[product.id as keyof typeof accentMap] : accentMap.progga
  const isProgga = product?.id === "progga"
  const isZentix = product?.id === "zentix"
  const isDocNexa = product?.id === "docnexa"

  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-3 backdrop-blur-md sm:items-center lg:p-4" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-demo-title"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className={`flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-2xl border shadow-2xl outline-none sm:h-[94dvh] sm:w-[calc(100vw-1.5rem)] sm:max-w-7xl sm:rounded-xl lg:h-[92vh] lg:w-[calc(100vw-2rem)] ${
          isProgga
            ? "border-emerald-100 bg-slate-50 text-slate-950"
            : isZentix
              ? "border-[#e63946]/20 bg-[#fef2f3] text-slate-950"
              : isDocNexa
                ? "border-[#e2e6ec] bg-[#fafafa] text-[#202636]"
                : "border-white/10 bg-slate-950 text-white"
        }`}
      >
        <header
          className={`sticky top-0 z-10 flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3 shadow-sm sm:gap-4 sm:px-5 ${
            isProgga ? "border-emerald-100 bg-white" : isZentix ? "border-[#e63946]/15 bg-white" : isDocNexa ? "border-[#e2e6ec] bg-white" : "border-white/10"
          }`}
        >
          <div className="min-w-0">
            <p className={`font-mono text-xs font-semibold uppercase tracking-wider ${isProgga ? "text-emerald-700" : isZentix ? "text-[#e63946]" : isDocNexa ? "text-[#3f9eb0]" : accent.text}`}>{product.category}</p>
            <h2 id="product-demo-title" className="truncate text-base font-semibold sm:text-xl">
              {product.name} Demo
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={product.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden min-h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition-colors sm:inline-flex ${accent.button}`}
            >
              Explore {product.name}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                isProgga
                  ? "border-emerald-100 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 focus-visible:ring-emerald-500"
                  : isZentix
                    ? "border-[#e63946]/20 bg-[#fef2f3] text-[#e63946] hover:bg-[#f9dfe2] focus-visible:ring-[#e63946]"
                    : isDocNexa
                      ? "border-[#e2e6ec] bg-[#f1f3f6] text-[#1f2f55] hover:bg-[#e2e6ec] focus-visible:ring-[#3f9eb0]"
                      : "border-white/10 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white/50"
              }`}
              aria-label="Close demo"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
          {product.id === "progga" ? <ProggaDemo /> : null}
          {product.id === "zentix" ? <ZentixDemo /> : null}
          {product.id === "docnexa" ? <DocNexaDemo /> : null}
        </main>

        <footer className={`sticky bottom-0 border-t bg-inherit p-3 sm:hidden ${isDocNexa ? "border-[#e2e6ec]" : "border-white/10"}`}>
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white ${accent.button}`}
          >
            Explore {product.name}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  )
}

function ProggaDemo() {
  const [activeService, setActiveService] = useState(proggaServices[0])
  const [credits, setCredits] = useState(5000)
  const [isRunning, setIsRunning] = useState(false)
  const [hasResult, setHasResult] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)

  function selectService(service: (typeof proggaServices)[number]) {
    setActiveService(service)
    setIsRunning(false)
    setHasResult(false)
    setActiveSlide(0)
  }

  function runDemo() {
    setIsRunning(true)
    setHasResult(false)
    window.setTimeout(() => {
      setCredits((current) => Math.max(current - activeService.cost, 0))
      setHasResult(true)
      setIsRunning(false)
    }, 900)
  }

  return (
    <div className="rounded-xl border border-emerald-100 bg-white shadow-sm shadow-emerald-950/5">
      <div className="border-b border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-slate-50 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              One workspace. Powerful AI.
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">Progga AI Workspace</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Select a service, run a predefined prompt, and preview the kind of usable output Progga AI can produce.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-white p-3 shadow-sm sm:p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Available Credits</p>
            <div className="mt-2 flex items-end gap-3">
              <span className="text-2xl font-semibold tabular-nums text-emerald-700 sm:text-3xl">{credits.toLocaleString()}</span>
              {hasResult ? <span className="pb-1 text-sm font-semibold text-slate-500">-{activeService.cost}</span> : null}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-0 xl:grid-cols-[300px_1fr]">
        <aside className="border-b border-emerald-100 p-4 xl:border-b-0 xl:border-r">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Services</p>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 xl:grid xl:overflow-visible xl:pb-0">
            {proggaServices.slice(0, 5).map((service) => {
              const Icon = service.icon
              const active = activeService.id === service.id
              return (
                <button
                  type="button"
                  key={service.id}
                  onClick={() => selectService(service)}
                  aria-pressed={active}
                  className={`flex min-h-12 shrink-0 items-center gap-3 rounded-lg border px-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 xl:w-full ${
                    active
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900 shadow-sm"
                      : "border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/60"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? "text-emerald-700" : "text-slate-500"}`} aria-hidden="true" />
                  {service.label}
                </button>
              )
            })}
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">More tools</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {proggaServices.slice(5).map((service) => {
            const Icon = service.icon
            const active = activeService.id === service.id
            return (
              <button
                type="button"
                key={service.id}
                onClick={() => selectService(service)}
                aria-pressed={active}
                className={`flex min-h-11 items-center gap-2 rounded-lg border px-3 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  active ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-emerald-50"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {service.label}
              </button>
            )
          })}
          </div>
        </aside>

        <section className="min-w-0 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-emerald-700">Selected service</p>
              <h4 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">{activeService.label}</h4>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{activeService.prompt}</p>
            </div>
            <Button onClick={runDemo} disabled={isRunning} className="min-h-11 w-full shrink-0 bg-emerald-700 text-white hover:bg-emerald-800 sm:w-auto">
              {isRunning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
              {activeService.id === "chat" ? "Send" : "Run Demo"}
            </Button>
          </div>

          <div className="mt-5 transition-opacity duration-200">
            {isRunning ? <ProggaProcessing label={activeService.id === "presentations" ? "Creating presentation..." : activeService.id === "documents" ? "Generating document..." : activeService.id === "images" ? "Generating image..." : activeService.id === "data" ? "Analyzing sample dataset..." : "Thinking through the prompt..."} /> : null}
            {!isRunning && activeService.id === "chat" ? <ProggaChatResult hasResult={hasResult} /> : null}
            {!isRunning && activeService.id === "documents" ? <ProggaDocumentResult hasResult={hasResult} /> : null}
            {!isRunning && activeService.id === "presentations" ? <ProggaPresentationResult hasResult={hasResult} activeSlide={activeSlide} setActiveSlide={setActiveSlide} /> : null}
            {!isRunning && activeService.id === "images" ? <ProggaImageResult hasResult={hasResult} prompt={activeService.prompt} /> : null}
            {!isRunning && activeService.id === "data" ? <ProggaDataResult hasResult={hasResult} /> : null}
            {!isRunning && (activeService.id === "coding" || activeService.id === "research") ? <ProggaSecondaryResult hasResult={hasResult} service={activeService.label} /> : null}
          </div>
        </section>
      </div>
    </div>
  )
}

function ProggaProcessing({ label }: { label: string }) {
  return (
    <div className="min-h-64 rounded-xl border border-emerald-100 bg-emerald-50/60 p-5 sm:min-h-80 sm:p-6">
      <div className="flex h-full min-h-48 flex-col items-center justify-center text-center sm:min-h-64">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
          <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
        </div>
        <p className="mt-5 text-lg font-semibold text-slate-950">{label}</p>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          Progga AI is preparing a frontend-only demo result. No AI API or backend service is being called.
        </p>
      </div>
    </div>
  )
}

function ProggaEmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-emerald-200 bg-slate-50 p-6 text-center sm:p-8">
      <Sparkles className="mx-auto h-8 w-8 text-emerald-600" aria-hidden="true" />
      <p className="mt-4 text-lg font-semibold text-slate-950">{title}</p>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">{text}</p>
    </div>
  )
}

function ProggaChatResult({ hasResult }: { hasResult: boolean }) {
  if (!hasResult) {
    return <ProggaEmptyState title="Ready for AI Chat" text="Send the sample prompt to preview a structured AI response inside a Progga AI workspace." />
  }

  return (
    <div className="rounded-xl border border-emerald-100 bg-slate-50 p-3 sm:p-4">
      <div className="max-w-2xl rounded-2xl bg-emerald-700 px-4 py-3 text-sm leading-6 text-white shadow-sm sm:ml-auto">
        Summarize the project update and draft a clear response.
      </div>
      <div className="mt-4 max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <p className="text-sm font-semibold text-emerald-700">AI response</p>
        <h5 className="mt-3 text-lg font-semibold text-slate-950">Project Update Summary</h5>
        <p className="mt-3 text-sm leading-7 text-slate-700">
          The project is moving forward with the core requirements confirmed, a clear next review milestone, and a short list of open decisions for the implementation team.
        </p>
        <div className="mt-4 rounded-lg bg-emerald-50 p-4">
          <p className="text-sm font-semibold text-slate-950">Recommended response</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            <li>Confirm the updated scope and expected delivery checkpoint.</li>
            <li>Ask stakeholders to review the remaining integration assumptions.</li>
            <li>Share the next action owners before the weekly progress call.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function ProggaDocumentResult({ hasResult }: { hasResult: boolean }) {
  if (!hasResult) {
    return <ProggaEmptyState title="Document generator ready" text="Run the sample prompt to preview a generated DOCX file result and a professional document page." />
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[0.78fr_1.22fr]">
      <div className="rounded-xl border border-emerald-100 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Generated file</p>
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-950">AI_Project_Proposal.docx</p>
              <p className="mt-1 text-xs text-slate-500">DOCX document • Generated</p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Ready
              </span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button type="button" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
              <Eye className="h-4 w-4" aria-hidden="true" />
              Preview
            </button>
            <button type="button" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download
            </button>
          </div>
        </div>
      </div>

      <div className="max-h-[62dvh] overflow-y-auto rounded-xl border border-slate-200 bg-slate-100 p-3 sm:p-4 xl:max-h-none">
        <article className="mx-auto max-w-2xl rounded bg-white px-4 py-5 text-slate-900 shadow-lg shadow-slate-950/10 sm:px-8 sm:py-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Project proposal</p>
          <h5 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">AI Document Processing System</h5>
          <p className="mt-2 text-sm text-slate-500">Prepared by Progga AI Document Generator • Draft v1</p>
          <section className="mt-6">
            <h6 className="text-sm font-semibold text-slate-950">Executive Summary</h6>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              This proposal outlines a secure AI-assisted document processing system for extracting, reviewing, and organizing business records with human oversight.
            </p>
          </section>
          <section className="mt-5 rounded-lg bg-emerald-50 p-4">
            <h6 className="text-sm font-semibold text-slate-950">Key Points</h6>
            <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-700">
              <li>Automated intake and classification of uploaded files.</li>
              <li>OCR and structured extraction for operational teams.</li>
              <li>Review workflow before export or system integration.</li>
            </ul>
          </section>
          <section className="mt-5">
            <h6 className="text-sm font-semibold text-slate-950">Implementation Approach</h6>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              The system will be delivered in phases: discovery, prototype, validation, deployment planning, and team enablement.
            </p>
          </section>
        </article>
      </div>
    </div>
  )
}

const proggaSlides = [
  {
    title: "AI Adoption in Modern Businesses",
    subtitle: "A practical roadmap for teams",
    type: "title",
  },
  {
    title: "Where AI Creates Value",
    subtitle: "Support, operations, content, documents, and analysis",
    type: "points",
  },
  {
    title: "Adoption Signals",
    subtitle: "Impact grows when workflows are specific and governed",
    type: "chart",
  },
  {
    title: "Recommendations",
    subtitle: "Start focused, review output, measure usage, expand carefully",
    type: "closing",
  },
]

function SlideCanvas({ slide, compact = false }: { slide: (typeof proggaSlides)[number]; compact?: boolean }) {
  return (
    <div className={`aspect-video overflow-hidden rounded-lg border border-emerald-100 bg-white p-3 text-slate-950 sm:p-4 ${compact ? "w-36 p-2 sm:w-40" : "w-full shadow-lg shadow-slate-950/10"}`}>
      <div className="flex h-full flex-col rounded-md bg-gradient-to-br from-emerald-50 via-white to-slate-50 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700">Progga AI Deck</span>
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
        </div>
        {slide.type === "title" ? (
          <div className="flex flex-1 flex-col justify-center">
            <h5 className={`${compact ? "text-xs" : "text-xl sm:text-3xl"} font-semibold tracking-tight`}>{slide.title}</h5>
            <p className={`${compact ? "mt-1 text-[8px]" : "mt-3 text-sm"} text-slate-600`}>{slide.subtitle}</p>
          </div>
        ) : null}
        {slide.type === "points" ? (
          <div className="mt-4 grid flex-1 gap-2">
            {[0, 1, 2].map((item) => (
              <div key={item} className="rounded-md bg-white/80 p-2 shadow-sm">
                <div className="h-2 w-2/3 rounded bg-emerald-300" />
                <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
              </div>
            ))}
          </div>
        ) : null}
        {slide.type === "chart" ? (
          <div className="mt-auto grid h-28 grid-cols-4 items-end gap-2">
            {[42, 68, 54, 86].map((height, index) => (
              <div key={index} className="rounded-t bg-emerald-500/80" style={{ height: `${height}%` }} />
            ))}
          </div>
        ) : null}
        {slide.type === "closing" ? (
          <div className="mt-4 grid flex-1 place-items-center">
            <div className="rounded-lg bg-emerald-700 p-4 text-center text-white">
              <Check className="mx-auto h-5 w-5" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold">Adopt AI with clear governance</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

function ProggaPresentationResult({
  hasResult,
  activeSlide,
  setActiveSlide,
}: {
  hasResult: boolean
  activeSlide: number
  setActiveSlide: (slide: number) => void
}) {
  if (!hasResult) {
    return <ProggaEmptyState title="Presentation builder ready" text="Run the demo to preview a structured four-slide deck with selectable thumbnails." />
  }

  return (
    <div className="rounded-xl border border-emerald-100 bg-slate-50 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Generated deck</p>
          <h5 className="mt-1 text-lg font-semibold text-slate-950">AI_Adoption_Businesses.pptx</h5>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button type="button" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Eye className="h-4 w-4" aria-hidden="true" />
            Preview
          </button>
          <button type="button" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-3 text-sm font-semibold text-white hover:bg-emerald-800">
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PPTX
          </button>
        </div>
      </div>
      <div className="mt-5 grid gap-4 xl:grid-cols-[1fr_230px]">
        <SlideCanvas slide={proggaSlides[activeSlide]} />
        <div className="flex gap-3 overflow-x-auto pb-1 xl:grid xl:content-start xl:overflow-visible xl:pb-0">
          {proggaSlides.map((slide, index) => (
            <button
              type="button"
              key={slide.title}
              onClick={() => setActiveSlide(index)}
              className={`shrink-0 rounded-lg border p-1 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                activeSlide === index ? "border-emerald-400 bg-emerald-50" : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <SlideCanvas slide={slide} compact />
              <p className="mt-1 px-1 text-xs font-semibold text-slate-700">Slide {index + 1}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProggaImageResult({ hasResult, prompt }: { hasResult: boolean; prompt: string }) {
  if (!hasResult) {
    return <ProggaEmptyState title="Image generation ready" text="Run the predefined prompt to preview a generated visual area and simulated download action." />
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
      <div className="aspect-[4/3] overflow-hidden rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-100 via-white to-slate-100 p-4 shadow-sm sm:p-6">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-white/80 bg-white/70 p-4 shadow-inner sm:p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white">AI Workspace</span>
            <ImageIcon className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="h-16 rounded-xl bg-emerald-200/70 sm:h-24" />
            <div className="h-16 rounded-xl bg-slate-200 sm:h-24" />
            <div className="h-16 rounded-xl bg-emerald-500/70 sm:h-24" />
          </div>
          <div>
            <div className="h-3 w-2/3 rounded bg-slate-300" />
            <div className="mt-2 h-3 w-1/2 rounded bg-emerald-300" />
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Prompt</p>
        <p className="mt-3 text-sm leading-7 text-slate-700">{prompt}</p>
        <div className="mt-5 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">Generated</div>
        <button type="button" className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 sm:w-auto">
          <Download className="h-4 w-4" aria-hidden="true" />
          Download image
        </button>
      </div>
    </div>
  )
}

function ProggaDataResult({ hasResult }: { hasResult: boolean }) {
  if (!hasResult) {
    return <ProggaEmptyState title="Data analysis ready" text="Run the sample CSV analysis to preview metrics, a chart, and concise AI-generated insights." />
  }

  return (
    <div className="rounded-xl border border-emerald-100 bg-slate-50 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Database className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-slate-950">sales-data.csv</p>
            <p className="text-sm text-slate-500">1,240 rows • 12 columns • Sample dataset</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Analyzed</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Revenue", "BDT 12.4M"],
          ["Growth", "+18.6%"],
          ["Top region", "Dhaka"],
          ["At-risk deals", "7"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
            <LineChart className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            Monthly performance
          </div>
          <div className="mt-5 flex h-40 min-w-0 items-end gap-2 sm:gap-3">
            {[42, 55, 48, 72, 66, 88].map((height, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t bg-emerald-500" style={{ height: `${height}%` }} />
                <span className="text-[10px] text-slate-500">M{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-sm font-semibold text-slate-950">AI insights</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            <li>Revenue improved most strongly in the last two months.</li>
            <li>Dhaka leads regional sales, but churn risk is concentrated in older accounts.</li>
            <li>Follow-up should prioritize seven high-value at-risk opportunities.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function ProggaSecondaryResult({ hasResult, service }: { hasResult: boolean; service: string }) {
  if (!hasResult) {
    return <ProggaEmptyState title={`${service} ready`} text="Run the demo to preview a concise generated workspace result for this secondary Progga AI tool." />
  }

  return (
    <div className="rounded-xl border border-emerald-100 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-emerald-700">{service} result</p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        Progga AI prepared a structured response with recommendations, next steps, and a clean format for review.
      </p>
    </div>
  )
}

function ZentixDemo() {
  const [workflow, setWorkflow] = useState<(typeof zentixWorkflows)[number]>(zentixWorkflows[0])
  const [step, setStep] = useState(0)
  const isComplete = step >= workflow.nodes.length

  function runWorkflow() {
    setStep(0)
    workflow.nodes.forEach((_, index) => {
      window.setTimeout(() => setStep(index + 1), 520 * (index + 1))
    })
  }

  function selectWorkflow(nextWorkflow: (typeof zentixWorkflows)[number]) {
    setWorkflow(nextWorkflow)
    setStep(0)
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#e63946]/15 bg-white shadow-sm shadow-[#0d1b2a]/10">
      <div className="border-b border-[#e63946]/15 bg-gradient-to-r from-[#0d1b2a] via-[#15263a] to-[#0d1b2a] p-4 text-white sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#fef2f3]">
              <RadioTower className="h-3.5 w-3.5" aria-hidden="true" />
              Multi-node execution visualizer
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">Zentix Automation Console</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#fef2f3]/85">
              Simulate AI routing, human approval checkpoints, CRM updates, and publishing workflows without running real integrations.
            </p>
          </div>
          <div className="grid w-full grid-cols-3 gap-2 text-center lg:w-auto">
            {[
              ["Agents", "12"],
              ["Success", "99.2%"],
              ["Avg Run", "1.4s"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/10 px-2 py-2 sm:px-3">
                <p className="text-lg font-semibold text-white">{value}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#fef2f3]/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-0 xl:grid-cols-[310px_1fr]">
        <aside className="border-b border-[#e63946]/15 bg-[#fef2f3] p-4 xl:border-b-0 xl:border-r">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Workflow demos</p>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 xl:grid xl:overflow-visible xl:pb-0">
            {zentixWorkflows.map((item) => {
              const Icon = item.icon
              const active = workflow.id === item.id
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => selectWorkflow(item)}
                  aria-pressed={active}
                  className={`flex min-h-16 w-72 shrink-0 items-start gap-3 rounded-xl border px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946] xl:w-full ${
                    active
                      ? "border-[#e63946]/40 bg-white text-[#0d1b2a] shadow-sm"
                      : "border-[#e63946]/10 bg-white/75 text-slate-700 hover:border-[#e63946]/25 hover:bg-white"
                  }`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${active ? "bg-[#e63946] text-white" : "bg-[#fef2f3] text-slate-500"}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{item.title}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-500">{item.description}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </aside>

        <section className="min-w-0 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#e63946]">Active workflow</p>
              <h4 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">{workflow.title}</h4>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{workflow.description}</p>
            </div>
            <Button onClick={runWorkflow} className="min-h-11 w-full shrink-0 bg-[#e63946] text-white hover:bg-[#c92f3b] sm:w-auto">
              <Workflow className="mr-2 h-4 w-4" />
              Run Workflow
            </Button>
          </div>

          <ZentixWorkflowRail nodes={workflow.nodes} step={step} />
          {workflow.id === "news" ? <ZentixNewsPanel complete={isComplete} step={step} /> : null}
          {workflow.id === "social-card" ? <ZentixSocialCardPanel complete={isComplete} step={step} /> : null}
          {workflow.id === "ai-workflow" ? <ZentixAutomationPanel complete={isComplete} step={step} /> : null}
          {workflow.id === "crm" ? <ZentixCrmPanel complete={isComplete} step={step} /> : null}
        </section>
      </div>
    </div>
  )
}

function ZentixWorkflowRail({ nodes, step }: { nodes: readonly string[]; step: number }) {
  return (
    <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      {nodes.map((node, index) => {
        const complete = step > index
        const active = step === index && step < nodes.length
        return (
          <div key={node} className="relative rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div
              className={`mb-4 flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold ${
                complete ? "bg-[#e63946] text-white" : active ? "bg-[#fef2f3] text-[#e63946] ring-1 ring-[#e63946]/25" : "bg-slate-100 text-slate-500"
              }`}
            >
              {complete ? <Check className="h-4 w-4" /> : active ? <Loader2 className="h-4 w-4 animate-spin" /> : index + 1}
            </div>
            <p className="text-sm font-semibold text-slate-950">{node}</p>
            <p className="mt-2 text-xs text-slate-500">{complete ? "Completed" : active ? "Processing" : "Queued"}</p>
            {index < nodes.length - 1 ? <ChevronRight className="absolute -right-5 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-slate-400 xl:block" /> : null}
          </div>
        )
      })}
    </div>
  )
}

function StatusBadge({ children, tone = "zentix" }: { children: React.ReactNode; tone?: "zentix" | "amber" | "emerald" | "slate" }) {
  const className =
    tone === "emerald"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : tone === "amber"
        ? "bg-amber-50 text-amber-700 ring-amber-200"
        : tone === "slate"
          ? "bg-slate-100 text-slate-600 ring-slate-200"
          : "bg-[#fef2f3] text-[#e63946] ring-[#e63946]/20"

  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${className}`}>{children}</span>
}

function ZentixNewsPanel({ complete, step }: { complete: boolean; step: number }) {
  return (
    <div className="mt-5 grid gap-4 xl:grid-cols-[0.78fr_1.22fr]">
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Source / Topic Input</p>
          <h5 className="mt-3 text-lg font-semibold text-slate-950">Enterprise AI adoption trends in Bangladesh</h5>
          <p className="mt-2 text-sm leading-6 text-slate-600">Source selected from a verified business technology feed. Topic confidence is high.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusBadge tone="emerald">Source selected</StatusBadge>
            <StatusBadge>{step > 1 ? "Topic detected" : "Detecting topic"}</StatusBadge>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Review state</p>
          <div className="mt-3 flex items-center gap-3">
            <UserRoundCheck className="h-5 w-5 text-[#e63946]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-slate-950">{step > 2 ? "Approved by editor" : "Review pending"}</p>
              <p className="text-xs text-slate-500">Human checkpoint before publishing.</p>
            </div>
          </div>
        </div>
      </div>

      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StatusBadge tone={complete ? "emerald" : "amber"}>{complete ? "Published" : step > 3 ? "Ready to publish" : "Draft being generated"}</StatusBadge>
          <span className="text-xs font-medium text-slate-500">Category: Business Automation</span>
        </div>
        <h5 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
          AI Automation Moves From Experiment to Enterprise Operations
        </h5>
        <p className="mt-3 text-sm leading-7 text-slate-700">
          Organizations are shifting from isolated AI experiments toward governed workflow automation that connects data, human review, and operational systems.
        </p>
        <div className="mt-5 rounded-lg bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-950">Generated summary</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Zentix prepares a reviewed article draft, social-ready excerpt, and publishing state so teams can control AI-assisted content operations end to end.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {["AI operations", "Governance", "Publishing"].map((tag) => (
            <span key={tag} className="rounded-full bg-[#fef2f3] px-3 py-1 text-xs font-semibold text-[#e63946]">{tag}</span>
          ))}
        </div>
      </article>
    </div>
  )
}

function ZentixSocialCardPanel({ complete, step }: { complete: boolean; step: number }) {
  return (
    <div className="mt-5 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Input article</p>
        <h5 className="mt-3 text-lg font-semibold text-slate-950">AI workflows reduce manual publishing delays</h5>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          The system extracts a shareable headline, caption, category, and visual direction from the approved article draft.
        </p>
        <div className="mt-5 rounded-lg bg-[#fef2f3] p-4">
          <p className="text-sm font-semibold text-[#0d1b2a]">Generated caption</p>
          <p className="mt-2 text-sm leading-6 text-[#0d1b2a]/80">
            Enterprise teams are using AI automation to move from manual queues to governed publishing workflows.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-100 p-4 shadow-sm">
        <div className="mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d1b2a] via-[#15263a] to-[#e63946] p-5 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold">Zentix</span>
            <span className="text-xs text-[#fef2f3]">Automation Brief</span>
          </div>
          <div className="mt-8 rounded-2xl bg-white/10 p-4 backdrop-blur sm:mt-10">
            <div className="h-24 rounded-xl bg-gradient-to-br from-[#fef2f3] via-white to-[#e63946]/40 sm:h-28" />
            <h5 className="mt-5 text-xl font-semibold leading-tight sm:text-2xl">AI workflows reduce manual publishing delays</h5>
            <p className="mt-3 text-sm leading-6 text-[#fef2f3]">
              From article input to branded social output with review control.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
            <span className="text-xs text-[#fef2f3]">Generated card</span>
            <StatusBadge tone={complete || step > 2 ? "emerald" : "amber"}>{complete || step > 2 ? "Ready" : "Composing"}</StatusBadge>
          </div>
        </div>
      </div>
    </div>
  )
}

function ZentixAutomationPanel({ complete, step }: { complete: boolean; step: number }) {
  const items = [
    ["Trigger", "Incoming request from operations queue", RadioTower],
    ["AI Analysis", "Classifies intent, urgency, and data needs", Bot],
    ["Human Review", "Manager approves before external action", UserRoundCheck],
    ["AI Refinement", "Generates final response and delivery plan", ShieldCheck],
    ["Delivery", "Action is sent to the selected channel", Send],
  ] as const

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
        {items.map(([label, text, Icon], index) => {
          const done = step > index
          const human = label === "Human Review"
          return (
            <div key={label} className={`rounded-xl border p-4 ${human ? "border-amber-200 bg-amber-50" : "border-[#e63946]/15 bg-[#fef2f3]/70"}`}>
              <Icon className={`h-5 w-5 ${human ? "text-amber-700" : "text-[#e63946]"}`} aria-hidden="true" />
              <p className="mt-4 text-sm font-semibold text-slate-950">{label}</p>
              <p className="mt-2 text-xs leading-5 text-slate-600">{text}</p>
              <div className="mt-4">
                <StatusBadge tone={done ? "emerald" : human ? "amber" : "zentix"}>{done ? "Completed" : human ? "Checkpoint" : "Queued"}</StatusBadge>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">
        {complete
          ? "Final action delivered after AI analysis, explicit human approval, and guarded refinement."
          : "Run the workflow to see AI and human checkpoints progress through a controlled automation path."}
      </div>
    </div>
  )
}

function ZentixCrmPanel({ complete, step }: { complete: boolean; step: number }) {
  return (
    <div className="mt-5 grid gap-4 xl:grid-cols-[0.82fr_1.18fr]">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">New lead</p>
        <h5 className="mt-3 text-lg font-semibold text-slate-950">Rahman Group</h5>
        <p className="mt-2 text-sm leading-6 text-slate-600">Interested in AI automation for sales follow-up and internal reporting.</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#fef2f3] p-3">
            <p className="text-xs text-[#e63946]">Lead score</p>
            <p className="mt-1 text-2xl font-semibold text-[#0d1b2a]">{step > 1 ? "86" : "--"}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Owner</p>
            <p className="mt-1 text-sm font-semibold text-slate-950">{step > 2 ? "Sales Team A" : "Unassigned"}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Automation output</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["Lead scored", step > 1, Target],
            ["Follow-up generated", step > 3, MessageSquareText],
            ["Record updated", complete, ClipboardCheck],
            ["Team notified", complete, Bell],
          ].map(([label, done, Icon]) => (
            <div key={String(label)} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              {typeof Icon !== "boolean" ? <Icon className={`h-4 w-4 ${done ? "text-emerald-600" : "text-slate-400"}`} aria-hidden="true" /> : null}
              <p className="mt-3 text-sm font-semibold text-slate-950">{label as string}</p>
              <p className="mt-1 text-xs text-slate-500">{done ? "Completed" : "Waiting"}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-[#fef2f3] p-4">
          <p className="text-sm font-semibold text-[#0d1b2a]">Generated follow-up</p>
          <p className="mt-2 text-sm leading-6 text-[#0d1b2a]/80">
            Thanks for your interest in AI workflow automation. Our team can map your sales process and identify the first high-impact automation path.
          </p>
        </div>
      </div>
    </div>
  )
}

function DocNexaDemo() {
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(-1)
  const [format, setFormat] = useState<"text" | "markdown" | "json">("text")
  const [searched, setSearched] = useState(false)
  const complete = step >= docSteps.length - 1

  function startDemo() {
    setStarted(true)
    setSearched(false)
    setStep(0)
    docSteps.forEach((_, index) => {
      window.setTimeout(() => setStep(index), 520 * (index + 1))
    })
  }

  const output = useMemo(() => {
    if (format === "json") return '{\n  "document": "sample-document.pdf",\n  "totalRevenue": "BDT 12,450,000",\n  "period": "Q4",\n  "confidence": "High"\n}'
    if (format === "markdown") return "## Extracted Summary\n\n- Document: sample-document.pdf\n- Total revenue: BDT 12,450,000\n- Period: Q4\n- Source: Page 2, table 3"
    return "Document: sample-document.pdf\nTotal revenue: BDT 12,450,000\nPeriod: Q4\nSource reference: Page 2, table 3"
  }, [format])

  return (
    <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
      <section className="rounded-lg border border-[#e2e6ec] bg-white p-4 shadow-sm sm:p-5">
        <div className="rounded-lg border border-dashed border-[#3f9eb0]/45 bg-[#f1f3f6] p-4 text-center sm:p-5">
          <Upload className="mx-auto h-8 w-8 text-[#3f9eb0]" aria-hidden="true" />
          <p className="mt-3 font-semibold text-[#202636]">{started ? "sample-document.pdf" : "Upload document"}</p>
          <p className="mt-2 text-sm text-slate-500">Frontend simulation only. No file is uploaded.</p>
          <Button onClick={startDemo} className="mt-4 min-h-11 w-full bg-[#1f2f55] text-white hover:bg-[#202636] sm:w-auto">
            Start Demo
          </Button>
        </div>

        <div className="mt-5 space-y-3">
          {docSteps.map((item, index) => {
            const done = step > index || (complete && index === docSteps.length - 1)
            const active = step === index && !complete
            return (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-[#e2e6ec] bg-[#fafafa] px-3 py-3 text-sm">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full ${done ? "bg-[#20a26b] text-white" : active ? "bg-[#f1f3f6] text-[#3f9eb0] ring-1 ring-[#3f9eb0]/30" : "bg-white text-slate-500 ring-1 ring-[#e2e6ec]"}`}>
                  {done ? <Check className="h-4 w-4" /> : active ? <Loader2 className="h-4 w-4 animate-spin" /> : index + 1}
                </span>
                <span className={done || active ? "text-[#202636]" : "text-slate-500"}>{item}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="rounded-lg border border-[#e2e6ec] bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-4 xl:grid-cols-2">
          <div className="min-h-64 rounded-lg border border-[#e2e6ec] bg-[#fafafa] p-4 text-[#202636] sm:min-h-72">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Original document preview</p>
            <div className="mt-5 max-h-72 space-y-3 overflow-y-auto rounded border border-[#e2e6ec] bg-white p-4 text-xs leading-6 sm:max-h-none">
              <div className="h-3 w-2/3 rounded bg-slate-300" />
              <div className="h-3 w-full rounded bg-[#f1f3f6]" />
              <div className="h-3 w-5/6 rounded bg-[#f1f3f6]" />
              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="h-12 rounded bg-[#f1f3f6]" />
                <div className="h-12 rounded bg-[#3f9eb0]/15" />
                <div className="h-12 rounded bg-[#f1f3f6]" />
              </div>
              <p className="pt-4 text-slate-500">Page 2 - Financial summary table</p>
            </div>
          </div>

          <div className="min-h-64 rounded-lg border border-[#e2e6ec] bg-[#1f2f55] p-4 sm:min-h-72">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {(["text", "markdown", "json"] as const).map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setFormat(item)}
                  className={`min-h-9 shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold uppercase ${format === item ? "bg-[#3f9eb0] text-white" : "bg-white/10 text-[#fafafa]"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words text-sm leading-7 text-[#fafafa]">{complete ? output : "Processed output will appear after OCR and structure extraction complete."}</pre>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_0.9fr]">
          <div className="rounded-lg border border-[#e2e6ec] bg-[#fafafa] p-4">
            <p className="text-sm font-semibold text-[#202636]">Download formats</p>
            <div className="mt-3 grid gap-2 min-[430px]:grid-cols-3 md:flex md:flex-wrap">
              {["DOCX", "Markdown", "JSON"].map((item) => (
                <span key={item} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#e2e6ec] bg-white px-3 py-2 text-xs text-[#202636] md:justify-start">
                  {item === "JSON" ? <FileJson className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-[#e2e6ec] bg-[#fafafa] p-4">
            <button type="button" onClick={() => setSearched(true)} className="flex min-h-11 w-full items-center gap-2 rounded-lg bg-[#1f2f55] px-3 py-2 text-left text-sm text-white">
              <Search className="h-4 w-4 text-[#3f9eb0]" />
              What was the total revenue?
            </button>
            <p className="mt-3 text-sm leading-6 text-[#202636]">
              {searched ? "The total revenue was BDT 12,450,000. Source: page 2, table 3." : "Run the sample search to preview document-grounded answers."}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
