import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WorkHero } from "@/components/work/work-hero"
import { ProjectsGrid } from "@/components/work/projects-grid"
import { ProjectFilters } from "@/components/work/project-filters"
import { CTASection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Our Work - Case Studies & Portfolio",
  description:
    "Explore our portfolio of successful projects. From startup MVPs to enterprise solutions, see how we've helped clients achieve their technical goals.",
  openGraph: {
    title: "Our Work - Case Studies & Portfolio | PulseCrafts",
    description: "Explore our portfolio of successful projects and case studies.",
    images: ["/og-work.jpg"],
  },
}

export default function WorkPage() {
  return (
    <div className="min-h-screen">
      <main>
        <WorkHero />
        {/* <div className="container py-16">
          <div className="grid lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1">
              <ProjectFilters />
            </aside>
            <div className="lg:col-span-3">
              <ProjectsGrid />
            </div>
          </div>
        </div> */}

        
        <CTASection />
      </main>
    </div>
  )
}

