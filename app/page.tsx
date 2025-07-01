// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
// import { HeroSection } from "@/components/sections/hero-section"
// import { ServicesSection } from "@/components/sections/services-section"
// import { TechStackSection } from "@/components/sections/tech-stack-section"
// import { TestimonialsSection } from "@/components/sections/testimonials-section"
// import { CaseStudiesSection } from "@/components/sections/case-studies-section"
// import { StatsSection } from "@/components/sections/stats-section"
// import { CTASection } from "@/components/sections/cta-section"

// export default function HomePage() {
//   return (
//     <div className="min-h-screen">
      
//       <main>
//         <HeroSection />
//         <ServicesSection />
//         <TechStackSection />
//         <CaseStudiesSection />
//         {/* <StatsSection /> */}
//         <TestimonialsSection />
//         <CTASection />
//       </main>
//     </div>
//   )
// }



import { HeroSection } from "@/components/sections/hero-section"
import { TechStackSection } from "@/components/sections/tech-stack-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { CaseStudiesSection } from "@/components/sections/case-studies-section"
import { CTASection } from "@/components/sections/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main>
        <HeroSection />
        <TechStackSection />
        <CaseStudiesSection />
        {/* <StatsSection /> */}
        <TestimonialsSection />
        <CTASection />
      </main>
    </div>
  )
}
