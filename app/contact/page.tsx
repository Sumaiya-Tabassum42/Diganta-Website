import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, Mail, MapPin, MessageSquareText, Phone } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { company } from "@/lib/products"

export const metadata: Metadata = {
  title: "Contact | Diganta AI",
  description:
    "Contact Diganta AI for product questions, AI solution discussions, enterprise inquiries, and general AI ecosystem support.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Diganta AI",
    description:
      "Reach Diganta AI for product questions, enterprise AI conversations, and solution discussions.",
    url: "/contact",
    type: "website",
  },
}

const inquiryTypes = [
  "Product questions about Progga AI, Zentix, or DocNexa",
  "AI solution and workflow discussions",
  "Enterprise implementation inquiries",
  "General Diganta AI and Mysoft Heaven conversations",
]

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white pt-6 sm:pt-8 lg:pt-10">
        <section className="border-b border-border/70 bg-slate-950 py-12 text-white sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Contact
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Talk with the Diganta AI team.
              </h1>
              <p className="mt-6 text-pretty text-base leading-8 text-slate-300 sm:text-lg">
                Ask about a product, describe an AI workflow, or start a practical solution conversation with the team behind Diganta AI.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-12 sm:py-14 lg:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <Reveal className="space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Send a message
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Share what you want to explore.
                </h2>
                <p className="mt-5 text-base leading-7 text-slate-600">
                  The form is intentionally short: name, email, and your query. Messages are delivered server-side to {company.contactEmail}.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-sm font-semibold text-slate-950">Good reasons to contact us</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                  {inquiryTypes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <MessageSquareText className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-3 text-sm text-slate-700">
                <a
                  href={`mailto:${company.contactEmail}`}
                  className="flex min-h-11 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 transition-colors hover:bg-slate-50"
                >
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  {company.contactEmail}
                </a>
                <a
                  href="tel:+8801958633202"
                  className="flex min-h-11 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 transition-colors hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  +880 1958-633202
                </a>
                <p className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    P.R. Tower, 924/1, Level 8, Begum Rokeya Sarani, Shewrapara,
                    Mirpur, Dhaka-1216, Bangladesh
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={140} className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-950/5 sm:p-7">
              <ContactForm />
              <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-600">
                <p className="font-semibold text-slate-950">Need company information?</p>
                <p className="mt-2">
                  Diganta AI is backed by {company.parentName}. For parent company details, visit the Mysoft Heaven website.
                </p>
                <Link
                  href="https://mysoftheaven.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-primary"
                >
                  Visit Mysoft Heaven
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-border/70 bg-slate-50 py-10 sm:py-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Continue exploring
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Review products or solution areas before starting the conversation.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-50"
              >
                Solutions
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
