"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import { motion } from "framer-motion"

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description: "Founded PulseCrafts with a mission to simplify complex tech challenges",
    achievements: ["Small passionate team", "First client projects", "Focus on clean code"],
    badge: "Founded",
  },
  {
    year: "2020",
    title: "Growing Expertise",
    description: "Expanded our tech stack and started working with startups",
    achievements: ["React & Node.js specialization", "10+ successful projects", "First startup MVP"],
    badge: "Growth",
  },
  {
    year: "2021",
    title: "Remote-First",
    description: "Adapted to remote work and expanded our global reach",
    achievements: ["Remote-first culture", "International clients", "DevOps expertise"],
    badge: "Adaptation",
  },
  {
    year: "2022",
    title: "AI Integration",
    description: "Started incorporating AI and machine learning into our solutions",
    achievements: ["AI/ML services", "25+ projects delivered", "Enterprise clients"],
    badge: "Innovation",
  },
  {
    year: "2023",
    title: "Scale & Impact",
    description: "Helped multiple startups raise funding and scale their platforms",
    achievements: ["Series A successes", "50+ team members", "Global partnerships"],
    badge: "Scale",
  },
  {
    year: "2025",
    title: "Full-Stack Powerhouse",
    description: "Established as a leading development partner for startups and enterprises",
    achievements: ["100+ projects", "Industry recognition", "Thought leadership"],
    badge: "Leadership",
  },
]

const badgeColors = {
  Founded: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Growth: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Adaptation: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  Innovation: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  Scale: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  Leadership: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
}

function TimelineSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Our Journey</h2>
          <p className="body-large max-w-2xl mx-auto">
            From a small team with big dreams to a full-stack powerhouse — here's how we've grown over the years.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full hidden lg:block" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} flex-col lg:gap-8`}
              >
                {/* Content */}
                <div className="flex-1 lg:max-w-md">
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-3xl font-bold gradient-text">{item.year}</div>
                          <Badge className={badgeColors[item.badge as keyof typeof badgeColors]}>{item.badge}</Badge>
                        </div>
                        <h3 className="text-xl font-semibold">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                        <div className="space-y-2">
                          {item.achievements.map((achievement) => (
                            <div key={achievement} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                              <span>{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline dot */}
                <div className="hidden lg:flex w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-background shadow-lg z-10" />

                {/* Spacer for alternating layout */}
                <div className="flex-1 lg:max-w-md hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


export default TimelineSection;

