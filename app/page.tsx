import { Hero } from "@/components/hero";
import {
  EcosystemPositioningSection,
  EnterpriseValueSection,
  LandingContactSection,
  ProductAttractionSection,
  SolutionsSection,
  WhyDigantaLandingSection,
} from "@/components/landing-sections";
import { ProductsSection } from "@/components/products-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Diganta AI",
  alternateName: "Mysoft Heaven (BD) Ltd.",
  url: "https://diganta.mysoftheaven.com/",
  logo: "https://res.cloudinary.com/dtppvn1sq/image/upload/v1786593118/Diganta_Logo_Favicon_wc2qjf.png",
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@digantaai.com",
    contactType: "customer support",
    areaServed: "BD",
    availableLanguage: ["en", "bn"],
  },
  sameAs: [
    "https://mysoftheaven.com/artificial-intelligence-development-company",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://diganta.mysoftheaven.com/",
  name: "Diganta AI",
  publisher: {
    "@type": "Organization",
    name: "Mysoft Heaven (BD) Ltd.",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <SiteHeader />
      <main className="min-h-dvh bg-background">
        <Hero />
        <EcosystemPositioningSection />
        <ProductsSection />
        <ProductAttractionSection />
        <SolutionsSection />
        <EnterpriseValueSection />
        <WhyDigantaLandingSection />
        <LandingContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
