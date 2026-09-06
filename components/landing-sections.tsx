import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Bot, BrainCircuit, Building2, CheckCircle2, Cpu, FileSearch, Layers3, LockKeyhole, MessageSquareText, Workflow } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"
import { company, products } from "@/lib/products"
import { services } from "@/lib/services"

const ecosystemPoints = [
  {
    label: "Progga AI",
    text: "A unified workspace for chat, documents, images, presentations, and analysis.",
    icon: Bot,
    color: "text-emerald-700",
    surface: "bg-emerald-50",
  },
  {
    label: "Zentix",
    text: "Workflow automation for AI-assisted operations and human-reviewed execution.",
    icon: Workflow,
    color: "text-[#e63946]",
    surface: "bg-[#fef2f3]",
  },
  {
    label: "DocNexa",
    text: "Document intelligence for extraction, structure, search, and review.",
    icon: FileSearch,
    color: "text-[#1f2f55]",
    surface: "bg-[#f1f3f6]",
  },
  {
    label: "More in the ecosystem",
    text: "New AI products are currently being developed.",
    icon: null,
    color: "text-slate-700",
    surface: "bg-slate-50",
  },
]

const solutionChoices = [
  {
    icon: Bot,
    title: "Need one AI workspace?",
    body: "Use Progga AI for everyday creation, analysis, and file-ready AI work.",
    href: "https://progga.digantaai.com/",
    label: "Progga AI",
    color: "text-emerald-700",
    surface: "bg-emerald-50",
    border: "border-emerald-200",
  },
  {
    icon: Workflow,
    title: "Need workflow automation?",
    body: "Use Zentix for routed business processes, AI assistance, and review loops.",
    href: "https://zentix.digantaai.com/",
    label: "Zentix",
    color: "text-[#e63946]",
    surface: "bg-[#fef2f3]",
    border: "border-[#e63946]/25",
  },
  {
    icon: FileSearch,
    title: "Need document intelligence?",
    body: "Use DocNexa to turn documents into structured, searchable information.",
    href: "https://doc-nexa.digantaai.com/",
    label: "DocNexa",
    color: "text-[#1f2f55]",
    surface: "bg-[#f1f3f6]",
    border: "border-[#e2e6ec]",
  },
]

const deliverySignals = [
  "AI opportunities mapped to real business workflows",
  "Product adoption supported by implementation thinking",
  "Human oversight designed into sensitive AI processes",
  "Dedicated routes into products, solutions, company context, and contact",
]

const whyPoints = [
  {
    icon: BrainCircuit,
    title: "Product-first capability",
    text: "Diganta AI presents working AI products instead of abstract service promises.",
  },
  {
    icon: Workflow,
    title: "Workflow-aware systems",
    text: "The ecosystem is built around how teams create, review, publish, search, and operate.",
  },
  {
    icon: LockKeyhole,
    title: "Enterprise direction",
    text: "The product language emphasizes controlled access, review, and deployment readiness where relevant.",
  },
]

export function EcosystemPositioningSection() {
  return (
    <section id="about" className="border-b border-border/70 bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-9 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Diganta AI ecosystem
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            A focused AI front door for products, solutions, and implementation.
          </h2>
        </Reveal>

        <Reveal delay={120} className="border-l border-slate-200 pl-5 sm:pl-8">
          <p className="max-w-3xl text-pretty text-lg leading-8 text-slate-700">
            Diganta AI connects Mysoft Heaven&apos;s product ecosystem with practical AI solution paths. The site should help people understand what exists today and where a custom AI conversation should begin.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {ecosystemPoints.map((point, index) => {
              const Icon = point.icon

              return (
              <div key={point.label} className="flex gap-3 border-t border-slate-200 pt-4">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 ${point.surface} ${point.color}`}>
                  {Icon ? (
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Image src="/logos/Icon.png" alt="" width={30} height={30} className="h-7 w-7 object-contain" />
                  )}
                </span>
                <div>
                  <p className="font-semibold text-slate-950">{point.label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{point.text}</p>
                  {index === 3 ? (
                    <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Future-facing
                    </p>
                  ) : null}
                </div>
              </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function SolutionsSection() {
  return (
    <section id="solutions" className="border-b border-border/70 bg-[#f8fafc] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              AI services and solutions
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              From product adoption to custom AI implementation.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Mysoft Heaven supports organizations that need a practical path from AI opportunity to deployed workflow, using product capability where it fits and custom work where it matters.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 sm:p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Delivery path
            </p>
            <div className="mt-6 space-y-5">
              {["Understand the workflow", "Design the AI layer", "Integrate, test, and improve"].map((item, index) => (
                <div key={item} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-950">{item}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {index === 0
                        ? "Clarify the people, data, systems, and review points involved."
                        : index === 1
                          ? "Choose where AI should generate, analyze, route, or assist decisions."
                          : "Move from prototype to reliable workflow with measured iteration."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => {
              const icons = [Cpu, Layers3, Workflow]
              const Icon = icons[index] ?? Cpu

              return (
                <Reveal key={service.id} delay={index * 80} className="border-t border-slate-200 pt-5">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-950">{service.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{service.description}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function EnterpriseValueSection() {
  return (
    <section className="border-b border-border/70 bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-9 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Business and enterprise value
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Clear product paths, with room for harder workflow questions.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Visitors can explore Progga AI, Zentix, and DocNexa directly, then contact the team when the workflow needs custom AI development, integration, or enterprise deployment thinking.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
            >
              Explore products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              Discuss an AI solution
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-950 shadow-sm">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">{company.parentName}</p>
              <p className="text-xs text-slate-500">Parent technology company</p>
            </div>
          </div>
          <ul className="mt-6 space-y-4">
            {deliverySignals.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-7 text-slate-700">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function ProductAttractionSection() {
  return (
    <section className="border-b border-border/70 bg-[#f8fafc] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-7 lg:grid-cols-[0.68fr_1.32fr] lg:items-start">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              Find the right solution
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Find the AI solution that fits your work.
            </h2>
          </div>

          <div className="grid gap-3">
            {solutionChoices.map((choice) => {
              const Icon = choice.icon

              return (
                <a
                  key={choice.title}
                  href={choice.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group grid gap-4 rounded-lg border bg-white p-4 shadow-sm shadow-slate-950/5 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 sm:grid-cols-[auto_1fr_auto] sm:items-center ${choice.border}`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${choice.surface} ${choice.color}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-slate-950">{choice.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{choice.body}</span>
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${choice.color}`}>
                    {choice.label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function WhyDigantaLandingSection() {
  return (
    <section className="border-b border-border/70 bg-slate-950 py-10 text-white sm:py-12 lg:py-14">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Why Diganta AI
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Built around products people can inspect, evaluate, and use.
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {whyPoints.map((point, index) => {
            const Icon = point.icon

            return (
              <Reveal as="article" key={point.title} delay={index * 90} className="border-l border-white/10 pl-5">
                <Icon className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">{point.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{point.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function LandingContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Contact
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Discuss an AI product, integration, or custom solution.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Share the workflow, product, or AI implementation question you want to explore. The form connects to the Diganta AI contact endpoint and reports clearly if email delivery has not been configured.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-slate-700">
            {products.map((product) => (
              <a
                key={product.id}
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-between border-b border-slate-200 py-3 font-medium transition-colors hover:text-primary"
              >
                <span>{product.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-950/5 sm:p-7">
          <ContactForm />
          <p className="mt-5 flex items-center gap-2 text-xs text-slate-500">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Messages are reviewed by the Diganta AI team.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
