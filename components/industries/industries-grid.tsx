"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Building2, Zap, GraduationCap, CreditCard, ArrowRight, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

const industries = [
  {
    icon: Building2,
    title: "IT Consulting",
    description: "Strategic technology consulting and digital transformation solutions for enterprises",
    features: [
      "Digital Transformation Strategy",
      "Legacy System Modernization",
      "Cloud Migration & Architecture",
      "Technology Assessment & Roadmap",
    ],
    badge: "Enterprise Focus",
    color: "blue",
  },
  {
    icon: Zap,
    title: "SaaS Platforms",
    description: "Scalable software-as-a-service solutions with multi-tenant architecture",
    features: [
      "Multi-tenant Architecture",
      "Subscription Management",
      "API-first Development",
      "Real-time Analytics Dashboard",
    ],
    badge: "High Growth",
    color: "purple",
  },
  {
    icon: GraduationCap,
    title: "EdTech Solutions",
    description: "Educational technology platforms that enhance learning experiences",
    features: [
      "Learning Management Systems",
      "Interactive Content Delivery",
      "Student Progress Tracking",
      "Virtual Classroom Integration",
    ],
    badge: "Innovation Leader",
    color: "green",
  },
  {
    icon: CreditCard,
    title: "FinTech Applications",
    description: "Secure financial technology solutions with compliance and scalability",
    features: [
      "Payment Gateway Integration",
      "Regulatory Compliance",
      "Fraud Detection Systems",
      "Real-time Transaction Processing",
    ],
    badge: "Security First",
    color: "orange",
  },
]

const colorClasses = {
  blue: {
    badge: "bg-blue-600 hover:bg-blue-700 text-white",
    icon: "text-blue-600 dark:text-blue-400",
    bg: "from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-blue-800/20",
  },
  purple: {
    badge: "bg-purple-600 hover:bg-purple-700 text-white",
    icon: "text-purple-600 dark:text-purple-400",
    bg: "from-purple-100 to-purple-50 dark:from-purple-900/30 dark:to-purple-800/20",
  },
  green: {
    badge: "bg-green-600 hover:bg-green-700 text-white",
    icon: "text-green-600 dark:text-green-400",
    bg: "from-green-100 to-green-50 dark:from-green-900/30 dark:to-green-800/20",
  },
  orange: {
    badge: "bg-orange-600 hover:bg-orange-700 text-white",
    icon: "text-orange-600 dark:text-orange-400",
    bg: "from-orange-100 to-orange-50 dark:from-orange-900/30 dark:to-orange-800/20",
  },
}

export function IndustriesGrid() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Industries We Serve</h2>
          <p className="body-large max-w-2xl mx-auto">
            Deep industry expertise combined with cutting-edge technology to deliver solutions that drive real business
            outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            const colors = colorClasses[industry.color as keyof typeof colorClasses]

            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-background to-secondary/20">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${colors.bg} rounded-lg flex items-center justify-center`}
                      >
                        <Icon className={`h-6 w-6 ${colors.icon}`} />
                      </div>
                      <Badge className={colors.badge}>{industry.badge}</Badge>
                    </div>
                    <CardTitle className="text-xl mb-2">{industry.title}</CardTitle>
                    <p className="text-muted-foreground text-sm">{industry.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {industry.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        asChild
                      >
                        <Link href="/contact">Book a Demo</Link>
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                        <Link href="/contact">Talk to Us</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Don't see your industry? We adapt our expertise to serve diverse sectors.
          </p>
          <Button variant="outline" size="lg" className="bg-background/80 backdrop-blur-sm" asChild>
            <Link href="/contact">
              Discuss Your Industry Needs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
