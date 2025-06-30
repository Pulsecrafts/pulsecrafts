"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Github, Linkedin, Twitter, MapPin } from "lucide-react"
import { motion } from "framer-motion"

const team = [
  {
    name: "Alex Chen",
    role: "Founder & CTO",
    bio: "Full-stack architect with 10+ years building scalable systems. Passionate about clean code and mentoring developers.",
    avatar: "/placeholder.svg?height=120&width=120",
    location: "San Francisco, CA",
    skills: ["React", "Node.js", "AWS", "System Design"],
    social: {
      github: "https://github.com/alexchen",
      linkedin: "https://linkedin.com/in/alexchen",
      twitter: "https://twitter.com/alexchen",
    },
  },
  {
    name: "Sarah Rodriguez",
    role: "Lead AI Engineer",
    bio: "AI/ML specialist focused on practical applications. Former Google engineer with expertise in LLMs and computer vision.",
    avatar: "/placeholder.svg?height=120&width=120",
    location: "Austin, TX",
    skills: ["Python", "TensorFlow", "OpenAI", "MLOps"],
    social: {
      github: "https://github.com/sarahrodriguez",
      linkedin: "https://linkedin.com/in/sarahrodriguez",
    },
  },
  {
    name: "Marcus Johnson",
    role: "DevOps Lead",
    bio: "Infrastructure expert who loves automating everything. Specializes in cloud architecture and CI/CD pipelines.",
    avatar: "/placeholder.svg?height=120&width=120",
    location: "Remote",
    skills: ["Docker", "Kubernetes", "AWS", "Terraform"],
    social: {
      github: "https://github.com/marcusjohnson",
      linkedin: "https://linkedin.com/in/marcusjohnson",
    },
  },
  {
    name: "Priya Patel",
    role: "Senior Full-Stack Developer",
    bio: "Frontend specialist with a keen eye for UX. Builds beautiful, performant applications that users love.",
    avatar: "/placeholder.svg?height=120&width=120",
    location: "Mumbai, India",
    skills: ["React", "TypeScript", "Next.js", "Design Systems"],
    social: {
      github: "https://github.com/priyapatel",
      linkedin: "https://linkedin.com/in/priyapatel",
      twitter: "https://twitter.com/priyapatel",
    },
  },
]

export function TeamSection() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Meet the Team Behind PulseCrafts</h2>
          <p className="body-large max-w-2xl mx-auto">
            Driven by Code. United by Vision. We're a close-knit team of full-stack engineers, designers, AI experts,
            and product thinkers who believe in solving real problems with clean, scalable, and meaningful tech.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Avatar */}
                    <Avatar className="w-24 h-24 mx-auto">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback className="text-lg">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    {/* Info */}
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                      <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                      <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground mb-3">
                        <MapPin className="h-3 w-3" />
                        <span>{member.location}</span>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>

                    {/* Skills */}
                    <div className="flex flex-wrap justify-center gap-1">
                      {member.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center space-x-2 pt-2">
                      {member.social.github && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                          <Link href={member.social.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                      {member.social.linkedin && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                          <Link href={member.social.linkedin} target="_blank" rel="noopener noreferrer">
                            <Linkedin className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                      {member.social.twitter && (
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                          <Link href={member.social.twitter} target="_blank" rel="noopener noreferrer">
                            <Twitter className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Want to join our team?</p>
          <Button variant="outline" size="lg" className="bg-background/80 backdrop-blur-sm" asChild>
            <Link href="/careers">View Open Positions</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
