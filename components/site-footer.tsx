import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { company, products } from "@/lib/products";

type SocialIconProps = {
  className?: string;
};

function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 8.8V6.9c0-.6.4-.8.8-.8h2V2.8L14 2.7c-3.1 0-4.8 1.9-4.8 5.3v.8H6v3.7h3.2V22H13v-9.5h3.1l.5-3.7H13V8.3c0-1 .3-1.5 1-1.5Z" />
    </svg>
  );
}

function InstagramIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="17"
        height="17"
        x="3.5"
        y="3.5"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.4" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.7 8.9H3.3V21h3.4V8.9ZM5 3a2 2 0 1 0 0 4.1A2 2 0 0 0 5 3Zm16 11.1c0-3.3-1.8-5.4-4.7-5.4-1.5 0-2.7.7-3.3 1.7V8.9H9.7V21H13v-6.2c0-1.8.9-2.9 2.4-2.9 1.4 0 2.1 1 2.1 2.8V21H21v-6.9Z" />
    </svg>
  );
}

const quickLinkColumns = [
  [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/services", label: "Solutions" },
    { href: "/about", label: "About" },
  ],
  [
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    {
      href: "https://mysoftheaven.com/",
      label: "Mysoft Heaven",
      external: true,
    },
  ],
];

const socialLinks = [
  {
    href: "https://www.facebook.com/digantaai",
    label: "Facebook",
    icon: FacebookIcon,
  },
  {
    href: "https://www.instagram.com/digantaai",
    label: "Instagram",
    icon: InstagramIcon,
  },
  {
    href: "https://www.linkedin.com/company/diganta-ai",
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#22375f] bg-[#07111f] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.65fr_0.9fr_1.15fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-lg transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Image
                src="https://res.cloudinary.com/dtppvn1sq/image/upload/v1786593118/Diganta_Logo_Favicon_wc2qjf.png"
                alt={company.name}
                width={44}
                height={44}
                className="h-11 w-11"
              />
              <span className="text-xl font-semibold text-white">
                Diganta AI
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Practical AI products and solutions built for real work.
            </p>
            <p className="mt-5 text-sm font-medium text-slate-100">
              The AI products, solutions, and services ecosystem of{" "}
              {company.parentName}.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0 text-cyan-300"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${company.contactEmail}`}
                  className="transition-colors hover:text-white"
                >
                  {company.contactEmail}
                </a>
              </p>

              <div className="pt-2">
                <p className="text-sm font-semibold text-white">Follow Us</p>
                <div className="mt-3 flex items-center gap-3">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition-colors hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Products
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {products.map((product) => (
                <li key={product.id}>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-2 text-slate-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    {product.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Quick Links
            </h2>
            <div className="mt-4 grid gap-2 min-[420px]:grid-cols-2">
              {quickLinkColumns.map((column, columnIndex) => (
                <ul key={columnIndex} className="space-y-3 text-sm">
                  {column.map((item) => (
                    <li key={item.href}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-8 items-center gap-1.5 text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                        >
                          {item.label}
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="inline-flex min-h-8 items-center text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Parent Company
            </h2>
            <div className="mt-4 rounded-md bg-white p-3">
              <Image
                src="/mysoft-logo.png"
                alt="Mysoft Heaven logo"
                width={254}
                height={73}
                className="h-auto w-full max-w-56"
              />
            </div>
            <p className="mt-4 text-sm font-semibold text-white">
              {company.parentName}
            </p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <a
                href="tel:+8801958633202"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-cyan-300"
                  aria-hidden="true"
                />
                +880 1958-633202
              </a>
              <a
                href="mailto:info@mysoftheaven.com"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-cyan-300"
                  aria-hidden="true"
                />
                info@mysoftheaven.com
              </a>
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-cyan-300"
                  aria-hidden="true"
                />
                <span>
                  P.R. Tower, 924/1, Level 8, Begum Rokeya Sarani, Shewrapara,
                  Mirpur, Dhaka-1216, Bangladesh
                </span>
              </p>
            </div>
            <a
              href="https://mysoftheaven.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Visit Mysoft Heaven
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {company.parentName}. All rights
            reserved.
          </p>
          <a
            href={`mailto:${company.contactEmail}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Diganta AI support: {company.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
