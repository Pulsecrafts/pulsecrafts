"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  // {
  //   id: 1,
  //   name: "Rohit Agarwal",
  //   role: "Founder",
  //   company: "Meditrek",
  //   avatar: "/placeholder.svg?height=60&width=60",
  //   rating: 5,
  //   content:
  //     "The Pulsecrafts team didn't just build what we asked — they challenged our thinking, proposed smarter solutions, and delivered a scalable React-based platform ahead of schedule. They've become our go-to tech partner for everything from AI integrations to DevOps.",
  //   project: "Healthcare Platform",
  //   tech: ["React", "Node.js", "AI Integration"],
  // },
  // {
  //   id: 2,
  //   name: "Sarah Lopez",
  //   role: "CEO",
  //   company: "Kindly",
  //   avatar: "/placeholder.svg?height=60&width=60",
  //   rating: 5,
  //   content:
  //     "We had a vision, but no internal tech team. Pulsecrafts took our idea from wireframes to a live MVP in 8 weeks. Their full-stack and product expertise helped us raise our first round of funding. Highly recommended for any early-stage startup.",
  //   project: "MVP Development",
  //   tech: ["Next.js", "PostgreSQL", "AWS"],
  // },
  // {
  //   id: 3,
  //   name: "Thomas Mueller",
  //   role: "CTO",
  //   company: "FleetForm",
  //   avatar: "/placeholder.svg?height=60&width=60",
  //   rating: 5,
  //   content:
  //     "We've worked with multiple dev agencies, and Pulsecrafts stands out. They write clean, modular code, communicate proactively, and hit every milestone. We trusted them with both backend refactoring and frontend revamp — they nailed both.",
  //   project: "Platform Refactoring",
  //   tech: ["TypeScript", "Microservices", "Docker"],
  // },
  // {
  //   id: 4,
  //   name: "Nikita Sen",
  //   role: "Head of Product",
  //   company: "Learnova",
  //   avatar: "/placeholder.svg?height=60&width=60",
  //   rating: 5,
  //   content:
  //     "Most teams just execute tasks. Pulsecrafts thinks like founders. They helped us improve UX, optimize performance, and even guided us on GTM from a technical standpoint. Working with them feels like having a CTO extension of our own team.",
  //   project: "Product Optimization",
  //   tech: ["React", "Performance", "UX"],
  // },
  {
    id: 5,
    name: "Internal Demo",
    role: "Developer Showcase",
    company: "Simhika.in",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    content:
      "Simhika.in was built to showcase Pulsecrafts’ ability to deliver a sleek, SEO-optimized astrology service platform. From booking flows to mobile UX — everything was crafted with intent.",
    project: "Astrology Platform",
    tech: ["React", "Tailwind CSS", "Modal UX"],
  },
  {
    id: 6,
    name: "BSVS",
    role: "Charitable Institution",
    company: "Bhartiya Shiksha Vikas Sansthan",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    content:
      "BSVS.vercel.app was developed to represent Bhartiya Shiksha Vikas Sansthan online — a pioneering institution committed to providing free quality education to over 3 lakh underprivileged students. Pulsecrafts helped us build a modern, multilingual, and accessible web platform that communicates our mission of empowerment through education with clarity and purpose.",
    project: "Institutional Public Website",
    tech: ["Next.js", "Tailwind CSS", "Multilingual Support", "Accessibility"],
  }
]

export function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Client Success Stories</h2>
          <p className="body-large max-w-2xl mx-auto">
            Don't just take our word for it. Here's what founders, CTOs, and product leaders say about partnering with
            PulseCrafts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-background to-secondary/20">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Quote Icon */}
                    <Quote className="h-8 w-8 text-blue-600 opacity-50" />

                    {/* Rating */}
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-muted-foreground leading-relaxed">"{testimonial.content}"</p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {testimonial.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Project */}
                    <div className="text-sm text-blue-600 font-medium">Project: {testimonial.project}</div>

                    {/* Author */}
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
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Ready to join our success stories?</p>
          <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
            ⭐ 4.9/5 Average Client Rating
          </Badge>
        </div>
      </div>
    </section>
  )
}
