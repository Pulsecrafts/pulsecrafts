"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink, TrendingUp, Users, Zap } from "lucide-react"
import { motion } from "framer-motion"

let x="/placeholder.svg?height=300&width=500"
const caseStudies = [
  {
    id: 4,
    title: "Simhika: Astrology Consultation Platform",
    description:
      "A sleek, responsive, and modern astrology service platform with seamless booking flow and custom design.",
    image: x, // Replace with actual image if available
    category: "Astrology",
    tech: ["React", "Tailwind", "Vercel"],
    metrics: [
      { icon: Users, label: "Bookings Handled", value: "1,000+" },
      { icon: TrendingUp, label: "SEO Optimized", value: "100%" },
      { icon: Zap, label: "Performance Score", value: "90+" },
    ],
    timeline: "3 weeks",
    href: "https://www.simhika.in/",
  },
  {
    id: 5,
    title: "BSVS: Educational Institution Website",
    description:
      "Developed a static, fast-loading, mobile-first school website with clean UI and optimized Lighthouse score.",
    image: x, // Replace with actual image if available
    category: "Education",
    tech: ["Next.js", "Tailwind", "Static Export"],
    metrics: [
      { icon: Zap, label: "Page Load Time", value: "<1s" },
      { icon: Users, label: "Active Visitors", value: "2,000+" },
      { icon: TrendingUp, label: "Accessibility", value: "100%" },
    ],
    timeline: "1 week",
    href: "https://bsvs.vercel.app",
  },
  {
    id: 6,
    title: "Quicky Digital: Developer Tools Hub",
    description:
      "Built a suite of SEO tools including QR generator, link shortener, and image blender, with full analytics and Open Graph.",
    image: x, // Replace with actual image if available
    category: "Developer Tools",
    tech: ["Next.js", "TypeScript", "SEO"],
    metrics: [
      { icon: TrendingUp, label: "Google Indexed", value: "Yes" },
      { icon: Users, label: "Tool Usage", value: "3,500+" },
      { icon: Zap, label: "Tool Load Time", value: "<500ms" },
    ],
    timeline: "2 weeks",
    href: "https://quicky.digital",
  },
  // Existing case studies...
]


export function CaseStudiesSection() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Success Stories</h2>
          <p className="body-large max-w-2xl mx-auto">
            Real projects, real results. See how we've helped startups and enterprises build, scale, and succeed with
            technology.
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-background">
                <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                  {/* Image */}
                  <div className={`relative aspect-[5/3] lg:aspect-auto ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <Image src={study.image || "/placeholder.svg"} alt={study.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-black">{study.category}</Badge>
                  </div>

                  {/* Content */}
                  <CardContent
                    className={`p-8 flex flex-col justify-center ${index % 2 === 1 ? "lg:col-start-1" : ""}`}
                  >
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold mb-3">{study.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{study.description}</p>
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2">
                        {study.tech.map((tech) => (
                          <Badge key={tech} variant="outline" className="bg-blue-50 dark:bg-blue-900/20">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-3 gap-4">
                        {study.metrics.map((metric) => {
                          const Icon = metric.icon
                          return (
                            <div key={metric.label} className="text-center">
                              <Icon className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                              <div className="font-bold text-lg">{metric.value}</div>
                              <div className="text-xs text-muted-foreground">{metric.label}</div>
                            </div>
                          )
                        })}
                      </div>

                      {/* Timeline & CTA */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="text-sm text-muted-foreground">
                          <span className="font-medium">Timeline:</span> {study.timeline}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={study.href}>
                              Case Study
                              <ExternalLink className="ml-1 h-3 w-3" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="bg-background/80 backdrop-blur-sm" asChild>
            <Link href="/work">
              View All Case Studies
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
