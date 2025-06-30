import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services/services-hero"
import { ServicesGrid } from "@/components/services/services-grid"
import { ProcessSection } from "@/components/services/process-section"
import { CTASection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Services - Full-Stack Development & AI Solutions",
  description:
    "Expert full-stack development, AI integration, DevOps, and technical consulting services. From MVP to enterprise-scale solutions.",
  openGraph: {
    title: "Services - Full-Stack Development & AI Solutions | PulseCrafts",
    description: "Expert development services from MVP to enterprise-scale solutions.",
    images: ["/og-services.jpg"],
  },
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <main>
        <ServicesHero />
        <ServicesGrid />
        <ProcessSection />
        <CTASection />
      </main>
    </div>
  )
}


