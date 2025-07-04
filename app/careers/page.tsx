import type { Metadata } from "next"
import { CareersHero } from "@/components/careers/careers-hero"
import { OpenPositions } from "@/components/careers/open-positions"
import { WhyWorkWithUs } from "@/components/careers/why-work-with-us"
import { ApplicationForm } from "@/components/careers/application-form"
import { CompanyBenefits } from "@/components/careers/company-benefits"
import { TeamCulture } from "@/components/careers/team-culture"

export const metadata: Metadata = {
  title: "Careers - Join Our Team",
  description:
    "Join PulseCrafts and help build the future of technology. We're looking for passionate developers, designers, and innovators to join our remote-first team.",
  openGraph: {
    title: "Careers - Join Our Team | PulseCrafts",
    description: "Join our team of passionate developers and innovators.",
    images: ["/og-careers.jpg"],
  },
}

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      <main>
        <CareersHero />
        {/* <OpenPositions /> */}
        <WhyWorkWithUs />
        <CompanyBenefits />
        {/* <TeamCulture /> */}
        <ApplicationForm />
      </main>
    </div>
  )
}
