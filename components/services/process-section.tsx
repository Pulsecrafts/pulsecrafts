"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, FileText, Code, Rocket } from "lucide-react"
import { motion } from "framer-motion"

const process = [
  {
    step: "01",
    icon: MessageSquare,
    title: "Discovery & Planning",
    description: "We start with a deep dive into your business goals, technical requirements, and user needs.",
    duration: "1-2 weeks",
    deliverables: ["Technical Requirements", "Project Roadmap", "Architecture Plan"],
  },
  {
    step: "02",
    icon: FileText,
    title: "Design & Architecture",
    description: "Create detailed technical specifications, system architecture, and user experience designs.",
    duration: "1-3 weeks",
    deliverables: ["System Architecture", "API Specifications", "UI/UX Designs"],
  },
  {
    step: "03",
    icon: Code,
    title: "Development & Testing",
    description: "Agile development with regular check-ins, code reviews, and comprehensive testing.",
    duration: "4-12 weeks",
    deliverables: ["Working Software", "Test Coverage", "Documentation"],
  },
  {
    step: "04",
    icon: Rocket,
    title: "Deployment & Support",
    description: "Production deployment, monitoring setup, and ongoing support to ensure success.",
    duration: "1-2 weeks",
    deliverables: ["Live Application", "Monitoring Setup", "Support Plan"],
  },
]

export function ProcessSection() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Our Development Process</h2>
          <p className="body-large max-w-2xl mx-auto">
            A proven methodology that ensures quality, transparency, and on-time delivery for every project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Step Number */}
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs font-mono">
                          {step.step}
                        </Badge>
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                          <Icon className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>

                      {/* Content */}
                      <div>
                        <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{step.description}</p>
                        <Badge variant="secondary" className="text-xs">
                          {step.duration}
                        </Badge>
                      </div>

                      {/* Deliverables */}
                      <div>
                        <h4 className="font-semibold text-sm mb-2">Deliverables:</h4>
                        <ul className="space-y-1">
                          {step.deliverables.map((deliverable) => (
                            <li key={deliverable} className="text-xs text-muted-foreground">
                              • {deliverable}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>

                  {/* Connector Line */}
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500" />
                  )}
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
