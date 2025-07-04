"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Senior Full-Stack Developer",
    avatar: "/placeholder.svg?height=60&width=60",
    quote:
      "The learning opportunities here are incredible. I've grown more in 2 years at PulseCrafts than in my previous 5 years combined.",
    tenure: "2 years",
  },
  {
    name: "Marcus Rodriguez",
    role: "DevOps Engineer",
    avatar: "/placeholder.svg?height=60&width=60",
    quote:
      "True work-life balance isn't just a buzzword here. The flexibility allows me to be present for my family while doing work I love.",
    tenure: "1.5 years",
  },
  {
    name: "Priya Patel",
    role: "Product Designer",
    avatar: "/placeholder.svg?height=60&width=60",
    quote:
      "The collaborative culture and diverse perspectives make every project exciting. Plus, the remote-first approach opened up global opportunities.",
    tenure: "3 years",
  },
]

const cultureValues = [
  "Innovation First",
  "Remote-Friendly",
  "Continuous Learning",
  "Work-Life Balance",
  "Diversity & Inclusion",
  "Open Communication",
  "Results-Oriented",
  "Team Collaboration",
]

export function TeamCulture() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Our Team Culture</h2>
          <p className="body-large max-w-2xl mx-auto">
            Hear from our team members about what it's really like to work at PulseCrafts and be part of our growing
            family.
          </p>
        </div>

        {/* Culture Values */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-center mb-8">What We Value</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {cultureValues.map((value, index) => (
              <motion.div
                key={value}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800"
                >
                  {value}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <Quote className="h-8 w-8 text-blue-600 opacity-50" />

                    <p className="text-muted-foreground leading-relaxed italic">"{testimonial.quote}"</p>

                    <div className="flex items-center space-x-3 pt-4 border-t">
                      <Avatar>
                        <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                        <AvatarFallback>
                          {testimonial.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        <div className="text-xs text-blue-600">{testimonial.tenure} at PulseCrafts</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold gradient-text">4.9/5</div>
            <div className="text-sm text-muted-foreground">Employee Satisfaction</div>
          </div>
          <div>
            <div className="text-3xl font-bold gradient-text">95%</div>
            <div className="text-sm text-muted-foreground">Retention Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold gradient-text">15+</div>
            <div className="text-sm text-muted-foreground">Countries</div>
          </div>
          <div>
            <div className="text-3xl font-bold gradient-text">50+</div>
            <div className="text-sm text-muted-foreground">Team Members</div>
          </div>
        </div>
      </div>
    </section>
  )
}
