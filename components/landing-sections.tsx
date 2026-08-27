import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cpu,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  Workflow,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { company, products } from "@/lib/products";
import { services } from "@/lib/services";

import { Reveal } from "@/components/reveal";

const productFocus = [
  "Unified AI workspace",
  "Content operations",
  "Document intelligence",
];

const enterprisePoints = [
  "Product teams and AI engineers working under one parent technology company",
  "AI products that can be explored directly on their dedicated websites",
  "Custom AI development and integration paths for organizations with specific workflows",
  "A practical focus on governance, review, deployment fit, and business usefulness",
];

const whyPoints = [
  {
    icon: BrainCircuit,
    title: "Product-first AI capability",
    text: "Diganta AI presents working AI products, not abstract service promises.",
  },
  {
    icon: Workflow,
    title: "Workflow-aware implementation",
    text: "The ecosystem focuses on how teams actually create, review, publish, search, and operate.",
  },
  {
    icon: LockKeyhole,
    title: "Enterprise direction",
    text: "The product language emphasizes controlled access, review loops, and deployment readiness where relevant.",
  },
];

const productPaths = [
  {
    title: "Unified AI workspace",
    product: "Progga AI",
    href: "https://progga.digantaai.com/",
    value: "Work with multiple AI capabilities in one clean workspace.",
    text: "Create, analyze, and prepare everyday work across chat, documents, images, and presentations.",
    cta: "Open Progga AI",
    visual: "progga",
  },
  {
    title: "AI workflow automation",
    product: "Zentix",
    href: "https://zentix.digantaai.com/",
    value: "Automate business and AI workflows with review-ready control.",
    text: "Coordinate triggers, AI processing, human approval, and operational actions in one flow.",
    cta: "Open Zentix",
    visual: "zentix",
  },
  {
    title: "Document intelligence",
    product: "DocNexa",
    href: "https://doc-nexa.digantaai.com/",
    value: "Turn documents into structured, searchable business intelligence.",
    text: "Process files, extract key fields, review results, and search inside document content.",
    cta: "Open DocNexa",
    visual: "docnexa",
  },
];

export function EcosystemPositioningSection() {
  return (
    <section
      id="about"
      className="border-b border-border/70 bg-slate-950 py-14 text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Diganta AI ecosystem
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            The AI product and solutions platform of Mysoft Heaven (BD) Ltd.
          </h2>
        </Reveal>

        <Reveal delay={140} className="space-y-7">
          <p className="text-pretty text-lg leading-8 text-slate-300">
            Diganta AI brings Mysoft Heaven&apos;s AI products, solution
            thinking, and implementation capability into one focused destination
            for customers, partners, and enterprise teams.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {productFocus.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-4"
              >
                <p className="text-sm font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-sm leading-7 text-slate-400">
            The platform is an umbrella for products and AI services, with each
            product continuing on its own dedicated website.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="border-b border-border/70 bg-slate-50 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            AI services and solutions
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            From product adoption to custom AI implementation.
          </h2>
          <p className="mt-5 text-pretty text-base leading-7 text-slate-600 sm:text-lg">
            Mysoft Heaven supports organizations that need a practical path from
            AI opportunity to deployed workflow.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service, index) => {
            const icons = [Cpu, Layers3, Workflow];
            const Icon = icons[index] ?? Cpu;

            return (
              <Reveal
                as="article"
                key={service.id}
                delay={index * 90}
                className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 sm:p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-slate-700">
                    {service.tagline}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function EnterpriseValueSection() {
  return (
    <section className="border-b border-border/70 bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Business and enterprise value
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            A clear front door for AI products, services, and enterprise
            conversations.
          </h2>
          <p className="mt-5 text-pretty text-base leading-7 text-slate-600 sm:text-lg">
            Visitors can explore Progga AI, Zentix, and DocNexa as live
            products, then talk with the team about tailored AI solutions when a
            standard product path is not enough.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#products"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
            >
              Explore products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              Discuss an AI solution
            </Link>
          </div>
        </Reveal>

        <Reveal
          delay={140}
          className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-slate-950 shadow-sm">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">
                {company.parentName}
              </p>
              <p className="text-xs text-slate-500">
                Parent technology company
              </p>
            </div>
          </div>
          <ul className="mt-7 space-y-4">
            {enterprisePoints.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm leading-7 text-slate-700"
              >
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function ProductAttractionSection() {
  return (
    <section className="border-b border-border/70 bg-slate-950 py-14 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Choose a product path
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Find the AI solution that fits your work.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {productPaths.map((path, index) => (
            <Reveal
              as="article"
              key={path.product}
              delay={index * 90}
              className={`group relative flex min-h-[440px] overflow-hidden rounded-xl border p-5 shadow-2xl shadow-slate-950/20 transition duration-300 motion-reduce:transition-none sm:p-6 ${
                path.visual === "progga"
                  ? "border-emerald-300/25 bg-[linear-gradient(145deg,rgba(240,253,244,0.98),rgba(255,255,255,0.94))] text-slate-950 hover:border-emerald-400/55 hover:shadow-emerald-950/20"
                  : path.visual === "zentix"
                    ? "border-[#e63946]/30 bg-[linear-gradient(145deg,#0d1b2a,#16233a)] text-white hover:border-[#e63946]/70 hover:shadow-[#e63946]/15"
                    : "border-[#e2e6ec] bg-[linear-gradient(145deg,#fafafa,#ffffff)] text-[#202636] hover:border-[#3f9eb0]/55 hover:shadow-[#1f2f55]/15"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-4 top-0 h-px ${
                  path.visual === "progga"
                    ? "bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
                    : path.visual === "zentix"
                      ? "bg-gradient-to-r from-transparent via-[#e63946] to-transparent"
                      : "bg-gradient-to-r from-transparent via-[#3f9eb0] to-transparent"
                }`}
              />
              <div className="flex h-full w-full flex-col">
                <div>
                  <p
                    className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                      path.visual === "progga"
                        ? "text-emerald-700"
                        : path.visual === "zentix"
                          ? "text-[#ffb4ba]"
                          : "text-[#3f9eb0]"
                    }`}
                  >
                    {path.title}
                  </p>
                  <h3
                    className={`mt-3 text-2xl font-semibold tracking-tight ${
                      path.visual === "zentix"
                        ? "text-white"
                        : path.visual === "docnexa"
                          ? "text-[#1f2f55]"
                          : "text-slate-950"
                    }`}
                  >
                    {path.product}
                  </h3>
                  <p
                    className={`mt-3 text-base font-semibold leading-7 ${
                      path.visual === "zentix" ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {path.value}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-7 ${
                      path.visual === "zentix" ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {path.text}
                  </p>
                </div>

                <div
                  className={`mt-6 rounded-lg border p-3 transition duration-300 motion-reduce:transition-none ${
                    path.visual === "progga"
                      ? "border-emerald-200 bg-white shadow-sm shadow-emerald-950/5 motion-safe:group-hover:-translate-y-1"
                      : path.visual === "zentix"
                        ? "border-white/10 bg-white/[0.06] motion-safe:group-hover:-translate-y-1"
                        : "border-[#e2e6ec] bg-white shadow-sm shadow-[#1f2f55]/5 motion-safe:group-hover:-translate-y-1"
                  }`}
                >
                  {path.visual === "progga" ? (
                    <div className="rounded-md border border-emerald-100 bg-emerald-50/60 p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          <span className="h-2 w-2 rounded-full bg-teal-400" />
                          <span className="h-2 w-2 rounded-full bg-slate-300" />
                        </div>
                        <span className="rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-emerald-700 shadow-sm">
                          AI tools
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                        {["Chat", "Documents", "Images", "Presentations"].map((item) => (
                          <span key={item} className="rounded-md border border-emerald-100 bg-white px-3 py-2 shadow-sm">
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-emerald-100">
                        <div className="h-2 w-2/3 rounded-full bg-emerald-500" />
                      </div>
                    </div>
                  ) : null}

                  {path.visual === "zentix" ? (
                    <div className="rounded-md border border-white/10 bg-[#0d1b2a] p-3">
                      <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-semibold text-white">
                        {["Trigger", "AI", "Review", "Action"].map((item, itemIndex) => (
                          <div key={item} className="relative">
                            {itemIndex > 0 ? <span className="absolute -left-2 top-4 h-px w-2 bg-[#e63946]/70" /> : null}
                            <div
                              className={
                                item === "Review"
                                  ? "rounded-md border border-[#fef2f3]/35 bg-[#fef2f3] px-2 py-3 text-[#0d1b2a]"
                                  : "rounded-md border border-[#e63946]/35 bg-[#e63946]/15 px-2 py-3"
                              }
                            >
                              {item}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 grid gap-2 text-xs">
                        <div className="flex items-center justify-between rounded-md bg-white/[0.06] px-3 py-2 text-slate-200">
                          <span>Publishing workflow</span>
                          <span className="text-[#ffb4ba]">Ready</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-white/[0.06] px-3 py-2 text-slate-200">
                          <span>Approval gate</span>
                          <span className="text-[#fef2f3]">Human</span>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {path.visual === "docnexa" ? (
                    <div className="rounded-md border border-[#e2e6ec] bg-[#fafafa] p-3">
                      <div className="grid grid-cols-[0.8fr_auto_1fr] items-center gap-3">
                        <div className="rounded-md border border-[#e2e6ec] bg-white p-3">
                          <div className="h-2 w-2/3 rounded bg-[#1f2f55]" />
                          <div className="mt-3 space-y-1.5">
                            <div className="h-1.5 rounded bg-[#f1f3f6]" />
                            <div className="h-1.5 rounded bg-[#f1f3f6]" />
                            <div className="h-1.5 w-4/5 rounded bg-[#f1f3f6]" />
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#3f9eb0]" aria-hidden="true" />
                        <div className="space-y-2 rounded-md border border-[#3f9eb0]/25 bg-white p-3 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#202636]">Revenue</span>
                            <span className="font-semibold text-[#20a26b]">Found</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#202636]">Source</span>
                            <span className="font-semibold text-[#3f9eb0]">Page 2</span>
                          </div>
                          <div className="rounded bg-[#f1f3f6] px-2 py-1 text-[#1f2f55]">
                            Searchable result
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                <a
                  href={path.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 motion-reduce:transition-none ${
                    path.visual === "progga"
                      ? "bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-500"
                      : path.visual === "zentix"
                        ? "bg-[#e63946] text-white hover:bg-[#c92f3c] focus-visible:ring-[#fef2f3]"
                        : "bg-[#1f2f55] text-white hover:bg-[#202636] focus-visible:ring-[#3f9eb0]"
                  }`}
                >
                  {path.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyDigantaLandingSection() {
  return (
    <section className="border-b border-border/70 bg-slate-950 py-14 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Why Diganta AI
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Built around products people can inspect, evaluate, and use.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {whyPoints.map((point, index) => {
            const Icon = point.icon;

            return (
              <Reveal
                as="article"
                key={point.title}
                delay={index * 90}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-6"
              >
                <Icon className="h-6 w-6 text-cyan-300" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {point.text}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LandingContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            Contact
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Discuss an AI product, integration, or custom solution.
          </h2>
          <p className="mt-5 text-pretty text-base leading-7 text-slate-600 sm:text-lg">
            Share the workflow, product, or AI implementation question you want
            to explore. The message is delivered server-side to the Diganta AI
            support inbox.
          </p>
          <div className="mt-8 space-y-4 text-sm text-slate-600">
            {products.map((product) => (
              <a
                key={product.id}
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 font-medium text-slate-800 transition-colors hover:bg-slate-50"
              >
                <span>{product.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={140}
          className="rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-950/5 sm:p-7"
        >
          <ContactForm />
          <p className="mt-5 flex items-center gap-2 text-xs text-slate-500">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Messages are reviewed by the Diganta AI team.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
