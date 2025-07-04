"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Globe, Users, Zap, Heart, Award, Coffee } from "lucide-react"
import { motion } from "framer-motion"

const reasons = [
  {
    icon: Globe,
    title: "Remote-First Culture",
    description: "Work from anywhere in the world with flexible hours and a focus on results, not location.",
    color: "from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30",
    iconColor: "text-blue-600",
  },
  {
    icon: Zap,
    title: "Cutting-Edge Projects",
    description: "Work on innovative projects using the latest technologies like AI, blockchain, and cloud computing.",
    color: "from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30",
    iconColor: "text-purple-600",
  },
  {
    icon: Users,
    title: "Collaborative Team",
    description: "Join a diverse, talented team that values collaboration, mentorship, and continuous learning.",
    color: "from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30",
    iconColor: "text-green-600",
  },
  {
    icon: Award,
    title: "Growth Opportunities",
    description: "Advance your career with learning budgets, conference attendance, and leadership opportunities.",
    color: "from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30",
    iconColor: "text-orange-600",
  },
  {
    icon: Heart,
    title: "Work-Life Balance",
    description: "Enjoy unlimited PTO, mental health support, and a culture that prioritizes your well-being.",
    color: "from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30",
    iconColor: "text-red-600",
  },
  {
    icon: Coffee,
    title: "Amazing Perks",
    description: "Competitive salary, equity options, home office setup, and annual team retreats.",
    color: "from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30",
    iconColor: "text-yellow-600",
  },
]

export function WhyWorkWithUs() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Why Work With Us?</h2>
          <p className="body-large max-w-2xl mx-auto">
            We believe that great work comes from great people in a great environment. Here's what makes PulseCrafts
            special.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div
                        className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${reason.color} flex items-center justify-center`}
                      >
                        <Icon className={`h-8 w-8 ${reason.iconColor}`} />
                      </div>
                      <h3 className="text-xl font-semibold">{reason.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                    </div>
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
