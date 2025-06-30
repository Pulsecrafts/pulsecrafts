"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Code, Users, Target } from "lucide-react"
import { motion } from "framer-motion"

const commitments = [
  {
    icon: Code,
    title: "Clean, Maintainable Code",
    description: "Writing scalable code that stands the test of time",
  },
  {
    icon: Target,
    title: "Real-World Solutions",
    description: "Solving actual business problems through technology",
  },
  {
    icon: Users,
    title: "Deep Partnerships",
    description: "Not just delivering projects, but owning outcomes",
  },
]

export function OurStory() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              <h2 className="heading-2">Born from Engineering. Built for Impact.</h2>
              <p className="body-large">
                In 2018, we launched PulseCrafts with a mission: to simplify complex tech challenges for startups,
                enterprises, and everything in between.
              </p>
              <p className="text-muted-foreground">
                We realized that many companies had ideas but lacked the technical clarity or resources to bring them to
                life. That's where we stepped in.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold">From day one, we've been committed to:</h3>
              <div className="space-y-4">
                {commitments.map((commitment, index) => {
                  const Icon = commitment.icon
                  return (
                    <motion.div
                      key={commitment.title}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{commitment.title}</h4>
                        <p className="text-sm text-muted-foreground">{commitment.description}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-0">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold gradient-text mb-2">2018</div>
                    <div className="text-muted-foreground">Founded with a Vision</div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">Started as a small passionate team</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">Focused on clean code & problem-solving</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">Grew into a full-stack powerhouse</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">Helping businesses scale worldwide</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
