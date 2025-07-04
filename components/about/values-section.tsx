"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart, Award, Users, Lightbulb } from "lucide-react"
import { motion } from "framer-motion"

const values = [
  {
    icon: Award,
    title: "Craftsmanship",
    description: "We take pride in writing clean, efficient, and scalable code. Every line is written with purpose.",
    color: "from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30",
    iconColor: "text-blue-600",
  },
  {
    icon: Heart,
    title: "Ownership",
    description: "We treat our clients' goals as our own and stay committed until the last mile.",
    color: "from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30",
    iconColor: "text-red-600",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description: "Technology evolves fast. We evolve faster by constantly learning, experimenting, and adapting.",
    color: "from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30",
    iconColor: "text-yellow-600",
  },
  {
    icon: Users,
    title: "Empathy",
    description:
      "We listen deeply — to our clients, users, and each other — to create solutions that genuinely matter.",
    color: "from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30",
    iconColor: "text-green-600",
  },
]

export function ValuesSection() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Our Core Values</h2>
          <p className="body-large max-w-2xl mx-auto">
            These principles guide everything we do — from the code we write to the relationships we build.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div
                        className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center`}
                      >
                        <Icon className={`h-8 w-8 ${value.iconColor}`} />
                      </div>
                      <h3 className="text-xl font-semibold">{value.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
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
