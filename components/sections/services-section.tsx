"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Code, Brain, Cloud, Smartphone, Database, Shield, ArrowRight, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

const services = [
  {
    icon: Code,
    title: "Full-Stack Development",
    description: "End-to-end web applications with React, Node.js, and modern frameworks",
    features: ["React/Next.js", "Node.js/Express", "TypeScript", "Database Design"],
    badge: "Most Popular",
    href: "/services/full-stack",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent solutions with LLMs, computer vision, and predictive analytics",
    features: ["OpenAI Integration", "Custom Models", "Data Pipeline", "ML Ops"],
    badge: "Trending",
    href: "/services/ai",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    description: "Scalable infrastructure, CI/CD pipelines, and cloud architecture",
    features: ["AWS/Azure/GCP", "Docker/K8s", "CI/CD", "Monitoring"],
    href: "/services/devops",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile apps for iOS and Android",
    features: ["React Native", "Flutter", "Native iOS/Android", "App Store Deploy"],
    href: "/services/mobile",
  },
  {
    icon: Database,
    title: "Backend & APIs",
    description: "Robust APIs, microservices, and database architecture",
    features: ["REST/GraphQL", "Microservices", "Database Optimization", "Security"],
    href: "/services/backend",
  },
  {
    icon: Shield,
    title: "Technical Consulting",
    description: "Architecture reviews, code audits, and technology strategy",
    features: ["Code Review", "Architecture", "Performance", "Security Audit"],
    href: "/services/consulting",
  },
]

export function ServicesSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Services That Scale</h2>
          <p className="body-large max-w-2xl mx-auto">
            From MVP to enterprise-scale, we provide the technical expertise to build, deploy, and scale your digital
            products with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-background to-secondary/20">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                        <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      {service.badge && (
                        <Badge
                          variant={service.badge === "Most Popular" ? "default" : "secondary"}
                          className={
                            service.badge === "Most Popular"
                              ? "bg-blue-600 hover:bg-blue-700"
                              : "bg-purple-600 hover:bg-purple-700 text-white"
                          }
                        >
                          {service.badge}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* <Button
                      variant="ghost"
                      className="w-full justify-between group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors"
                      asChild
                    >
                      <Link href={service.href}>
                        Learn More
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button> */}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="bg-background/80 backdrop-blur-sm" asChild>
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
