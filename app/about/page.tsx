import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, Layers3, Target, Workflow } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { company, products } from "@/lib/products"

export const metadata: Metadata = {
  title: "About | Diganta AI",
  description:
    "Learn how Diganta AI represents the AI products, solutions, and services ecosystem of Mysoft Heaven (BD) Ltd.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Diganta AI",
    description:
      "Diganta AI is the AI ecosystem for products, solutions, and services by Mysoft Heaven (BD) Ltd.",
    url: "/about",
    type: "website",
  },
}

const principles = [
  {
    icon: Target,
    title: "Practical business fit",
    text: "The focus is on AI systems that support real work, not abstract demonstrations.",
  },
  {
    icon: Workflow,
    title: "Workflow-aware design",
    text: "Products and solutions are shaped around creation, review, automation, search, and operational use.",
  },
  {
    icon: Layers3,
    title: "Product and service ecosystem",
    text: "Diganta AI connects live products with implementation paths for organizations that need tailored support.",
  },
]

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white pt-6 sm:pt-8 lg:pt-10">
        <section className="border-b border-border/70 bg-slate-950 py-12 text-white sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                About Diganta AI
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                The AI product and solutions ecosystem of Mysoft Heaven.
              </h1>
              <p className="mt-6 text-pretty text-base leading-8 text-slate-300 sm:text-lg">
                Diganta AI is the platform through which {company.parentName} presents AI products, solution thinking, and enterprise-ready AI capabilities.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-b border-border/70 bg-white py-12 sm:py-14 lg:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
            <Reveal className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Parent company
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                {company.parentName}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Mysoft Heaven (BD) Ltd. is the technology company behind Diganta AI and its product ecosystem.
              </p>
            </Reveal>
            <Reveal delay={100} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                AI ecosystem
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                Diganta AI
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Diganta AI brings together AI products, services, and implementation capability under one focused brand.
              </p>
            </Reveal>
            <Reveal delay={200} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Outcome
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                AI products, solutions, and services
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                The platform helps visitors evaluate products and start practical AI solution conversations.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-b border-border/70 bg-slate-50 py-12 sm:py-14 lg:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Product ecosystem
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Three product paths, one AI platform direction.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Each product addresses a different kind of work: unified AI creation, automation, or document intelligence.
              </p>
            </Reveal>
            <div className="grid gap-4">
              {products.map((product, index) => (
                <Reveal
                  as="article"
                  key={product.id}
                  delay={index * 90}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">{product.category}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">{product.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{product.tagline}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Approach and vision
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                AI that earns its place in daily work.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {principles.map((item, index) => {
                const Icon = item.icon

                return (
                  <Reveal
                    as="article"
                    key={item.title}
                    delay={index * 90}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 sm:p-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
            <Reveal delay={160} className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              >
                Talk to Our Team
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
