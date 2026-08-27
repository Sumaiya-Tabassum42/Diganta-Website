import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  FileText,
  GitBranch,
  Layers3,
  Workflow,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Solutions | Diganta AI",
  description:
    "AI solutions and services from Diganta AI and Mysoft Heaven, including strategy, custom AI development, integration, workflow automation, document AI, and enterprise implementation.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Diganta AI Solutions",
    description:
      "Explore practical AI solution areas for business workflows, product integration, document intelligence, and enterprise implementation.",
    url: "/services",
    type: "website",
  },
};

const solutionAreas = [
  {
    icon: BrainCircuit,
    title: "AI Strategy & Consulting",
    text: "Identify practical AI opportunities, define workflow fit, and prioritize initiatives that can move toward implementation.",
  },
  {
    icon: Bot,
    title: "Custom AI Development",
    text: "Design and build AI-assisted experiences around specific business data, processes, and operational constraints.",
  },
  {
    icon: Layers3,
    title: "AI Platform Integration",
    text: "Connect AI products and capabilities into existing systems so teams can adopt them without disconnected tool sprawl.",
  },
  {
    icon: Workflow,
    title: "Business Workflow Automation",
    text: "Shape automations around triggers, AI processing, human review, and controlled delivery actions.",
  },
  {
    icon: FileText,
    title: "Document AI",
    text: "Support document processing, OCR, extraction, validation, and searchable information workflows.",
  },
  {
    icon: GitBranch,
    title: "Enterprise AI Implementation",
    text: "Plan deployment, review loops, access patterns, and improvement cycles for production-oriented AI systems.",
  },
];

const approach = [
  "Understand the business problem and the people involved in the workflow.",
  "Design the AI-assisted process, including review and control points.",
  "Integrate or build the right product, model, data, and interface pieces.",
  "Test with realistic inputs and human oversight before broader rollout.",
  "Deploy, measure usefulness, and improve the workflow over time.",
];

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white pt-6 sm:pt-8 lg:pt-10">
        <section className="border-b border-border/70 bg-slate-950 py-12 text-white sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                AI solutions
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Practical AI systems for real business workflows.
              </h1>
              <p className="mt-6 text-pretty text-base leading-8 text-slate-300 sm:text-lg">
                Diganta AI connects product capability with implementation
                support, helping organizations move from AI ideas to usable
                workflows.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Discuss an AI Solution
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>

        <section className="border-b border-border/70 bg-slate-50 py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Solution areas
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Focused support across strategy, build, integration, and
                adoption.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {solutionAreas.map((area, index) => {
                const Icon = area.icon;

                return (
                  <Reveal
                    as="article"
                    key={area.title}
                    delay={index * 80}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 transition-colors hover:border-primary/30 sm:p-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {area.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-border/70 bg-white py-12 sm:py-14 lg:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Delivery approach
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Built around workflow clarity and human oversight.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                AI projects become useful when the problem, data, interface,
                review path, and deployment model are designed together.
              </p>
            </Reveal>
            <Reveal
              delay={140}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
            >
              <ol className="space-y-4">
                {approach.map((item, index) => (
                  <li
                    key={item}
                    className="flex gap-4 rounded-lg bg-white p-4 shadow-sm shadow-slate-950/5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="text-sm leading-7 text-slate-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section className="py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Connected products
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Product paths for common AI needs.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {products.map((product, index) => (
                <Reveal
                  as="article"
                  key={product.id}
                  delay={index * 90}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    {product.category}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-950">
                    {product.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {product.tagline}
                  </p>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                  >
                    Explore product
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
