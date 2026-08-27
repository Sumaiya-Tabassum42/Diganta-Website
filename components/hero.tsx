import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";

import { HeroEcosystemBackground } from "@/components/hero-ecosystem-background";
import { HeroShowcase } from "@/components/hero-showcase";
import { company } from "@/lib/products";

export function Hero() {
  return (
    <section className="hero-section relative overflow-hidden border-b border-border/70 bg-white">
      <HeroEcosystemBackground />

      {/* Foreground readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-white/80 sm:to-white/70"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:grid-cols-[0.96fr_1.04fr] lg:gap-10 lg:px-8 lg:py-12 xl:py-14">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <span
            className="hero-enter inline-flex max-w-full items-center gap-2 rounded-full border border-slate-200/80 bg-white/88 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-slate-600 shadow-sm backdrop-blur-md sm:px-3.5 sm:text-xs"
            style={{ animationDelay: "0ms" }}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
              aria-hidden="true"
            />

            <span className="truncate">
              An AI ecosystem by {company.parentName}
            </span>
          </span>

          {/* MOBILE headline */}
          <h1
            className="hero-enter mx-auto mt-5 max-w-[22rem] text-balance text-[2.35rem] font-semibold leading-[1.02] tracking-[-0.045em] text-slate-950 sm:hidden"
            style={{ animationDelay: "120ms" }}
          >
            AI products built for real work.
          </h1>

          {/* TABLET / DESKTOP headline */}
          <h1
            className="hero-enter mt-5 hidden text-balance font-semibold leading-[1.06] tracking-tight text-slate-950 sm:block sm:text-5xl md:text-6xl lg:max-w-3xl"
            style={{ animationDelay: "120ms" }}
          >
            AI products and solutions built for real business workflows.
          </h1>

          {/* MOBILE copy */}
          <p
            className="hero-enter mx-auto mt-4 max-w-[21rem] text-pretty text-[15px] leading-6 text-slate-600 sm:hidden"
            style={{ animationDelay: "240ms" }}
          >
            Explore focused AI products for smarter work, business automation,
            and document intelligence.
          </p>

          {/* TABLET / DESKTOP copy */}
          <p
            className="hero-enter mx-auto mt-5 hidden max-w-2xl text-pretty text-lg leading-8 text-slate-600 sm:block lg:mx-0"
            style={{ animationDelay: "240ms" }}
          >
            Diganta AI showcases Mysoft Heaven&apos;s AI product ecosystem,
            including Progga AI, Zentix, and DocNexa, while opening the door for
            custom AI development and enterprise AI implementation.
          </p>

          {/* CTAs */}
          <div
            className="hero-enter mx-auto mt-6 flex w-full max-w-sm items-center justify-center gap-2 sm:mt-7 sm:max-w-none sm:justify-center sm:gap-3 lg:justify-start"
            style={{ animationDelay: "360ms" }}
          >
            <Link
              href="#products"
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 sm:min-h-11 sm:flex-none sm:px-6 sm:py-2.5 sm:text-sm"
            >
              Explore Products
              <ArrowRight
                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#contact"
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white/88 px-3 py-2 text-xs font-semibold text-slate-950 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 sm:min-h-11 sm:flex-none sm:px-6 sm:py-2.5 sm:text-sm"
            >
              <MessageSquareText
                className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              Discuss Solution
            </Link>
          </div>

          {/* Product indicators — hide on mobile to reduce text clutter */}
          <div
            className="hero-enter mt-8 hidden gap-3 text-left sm:grid sm:grid-cols-3"
            style={{ animationDelay: "480ms" }}
          >
            {[
              {
                name: "Progga AI",
                dot: "bg-emerald-500",
                hover: "hover:border-emerald-200 hover:shadow-emerald-100/70",
              },
              {
                name: "Zentix",
                dot: "bg-rose-500",
                hover: "hover:border-rose-200 hover:shadow-rose-100/70",
              },
              {
                name: "DocNexa",
                dot: "bg-cyan-500",
                hover: "hover:border-cyan-200 hover:shadow-cyan-100/70",
              },
            ].map((product) => (
              <div
                key={product.name}
                className={[
                  "group rounded-lg border border-slate-200/75 bg-white/70 px-4 py-3",
                  "shadow-sm backdrop-blur-md",
                  "transition-all duration-300",
                  "hover:-translate-y-1 hover:bg-white/90 hover:shadow-lg",
                  product.hover,
                ].join(" ")}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${product.dot}`}
                    aria-hidden="true"
                  />

                  <p className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                    Product
                  </p>
                </div>

                <p className="mt-1.5 text-sm font-semibold text-slate-950">
                  {product.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <div
          className="hero-enter relative mt-8 sm:mt-10 lg:mt-0"
          style={{ animationDelay: "300ms" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[8%] -z-10 rounded-full bg-gradient-to-br from-emerald-200/20 via-cyan-200/20 to-rose-200/15 blur-3xl"
          />

          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
