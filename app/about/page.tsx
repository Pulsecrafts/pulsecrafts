import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { OurStory } from "@/components/about/our-story"
import { TeamSection } from "@/components/about/team-section"
import { ValuesSection } from "@/components/about/values-section"
import { TimelineSection } from "@/components/about/timeline-section"

export const metadata: Metadata = {
  title: "About Us - Our Story & Mission",
  description:
    "Learn about PulseCrafts' journey from a passionate spark to a scalable vision. Meet our team of full-stack engineers, designers, and AI experts.",
  openGraph: {
    title: "About Us - Our Story & Mission | PulseCrafts",
    description: "Learn about our journey and mission to simplify complex tech challenges.",
    images: ["/og-about.jpg"],
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <main>
        <AboutHero />
        <OurStory />
        <ValuesSection />
        <TimelineSection />
        {/* <TeamSection /> */}
      </main>
    </div>
  )
}

// import React from 'react'

// const page = () => {
//   return (
//     <div className='w-full h-screen flex items-center justify-center'>
//       page is being build
//     </div>
//   )
// }

// export default page