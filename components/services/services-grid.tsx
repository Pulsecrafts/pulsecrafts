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
    description: "Complete web applications built with modern frameworks and best practices",
    features: [
      "React/Next.js Frontend",
      "Node.js/Express Backend",
      "TypeScript Integration",
      "Database Design & Optimization",
      "API Development",
      "Performance Optimization",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    pricing: "Starting at $15k",
    timeline: "6-12 weeks",
    badge: "Most Popular",
    href: "/contact",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent solutions with LLMs, computer vision, and predictive analytics",
    features: [
      "OpenAI/GPT Integration",
      "Custom Model Training",
      "Data Pipeline Setup",
      "ML Operations (MLOps)",
      "Computer Vision",
      "Natural Language Processing",
    ],
    technologies: ["Python", "TensorFlow", "OpenAI", "Langchain", "Pinecone"],
    pricing: "Starting at $20k",
    timeline: "8-16 weeks",
    badge: "Trending",
    href: "/contact",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud Infrastructure",
    description: "Scalable infrastructure, CI/CD pipelines, and cloud architecture",
    features: [
      "Cloud Architecture (AWS/Azure/GCP)",
      "Docker Containerization",
      "Kubernetes Orchestration",
      "CI/CD Pipeline Setup",
      "Monitoring & Logging",
      "Security Implementation",
    ],
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    pricing: "Starting at $10k",
    timeline: "4-8 weeks",
    href: "/contact",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile apps for iOS and Android",
    features: [
      "React Native Development",
      "Flutter Applications",
      "Native iOS/Android",
      "App Store Deployment",
      "Push Notifications",
      "Offline Functionality",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
    pricing: "Starting at $25k",
    timeline: "10-16 weeks",
    href: "/contact",
  },
  {
    icon: Database,
    title: "Backend & API Development",
    description: "Robust APIs, microservices, and database architecture",
    features: [
      "RESTful API Design",
      "GraphQL Implementation",
      "Microservices Architecture",
      "Database Optimization",
      "Authentication & Security",
      "Third-party Integrations",
    ],
    technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"],
    pricing: "Starting at $12k",
    timeline: "6-10 weeks",
    href: "/contact",
  },
  {
    icon: Shield,
    title: "Technical Consulting",
    description: "Architecture reviews, code audits, and technology strategy",
    features: [
      "Code Review & Audit",
      "Architecture Assessment",
      "Performance Analysis",
      "Security Evaluation",
      "Technology Strategy",
      "Team Training",
    ],
    technologies: ["Various", "Best Practices", "Industry Standards"],
    pricing: "Starting at $5k",
    timeline: "2-4 weeks",
    href: "/contact",
  },
]

export function ServicesGrid() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8">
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
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-background to-secondary/20">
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
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

                    {/* Pricing & Timeline
                    <div className="flex justify-between text-sm mb-4">
                      <span className="font-semibold text-green-600">{service.pricing}</span>
                      <span className="text-muted-foreground">{service.timeline}</span>
                    </div> */}
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Features */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">What's Included:</h4>
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Technologies:</h4>
                      <div className="flex flex-wrap gap-1">
                        {service.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      asChild
                    >
                      <Link href={service.href}>
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
