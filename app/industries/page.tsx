import type { Metadata } from "next"
import { IndustriesHero } from "@/components/industries/industries-hero"
import { IndustriesGrid } from "@/components/industries/industries-grid"
import { CTASection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Industries - IT Consulting, SaaS, EdTech & FinTech Solutions",
  description:
    "Specialized solutions for IT Consulting, SaaS platforms, EdTech innovations, and FinTech applications. Industry-focused expertise.",
  openGraph: {
    title: "Industries - Specialized Solutions | PulseCrafts",
    description: "Industry-focused solutions for IT Consulting, SaaS, EdTech, and FinTech.",
    images: ["/og-industries.jpg"],
  },
}

export default function IndustriesPage() {
  return (
    <div className="min-h-screen">
      <main>
        <IndustriesHero />
        <IndustriesGrid />
        <CTASection />
      </main>
    </div>
  )
}
