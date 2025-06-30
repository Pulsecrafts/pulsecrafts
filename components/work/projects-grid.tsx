"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, TrendingUp, Users, Zap, Calendar, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const projects = [
  {
    id: 1,
    title: "Meditrek - Healthcare Platform",
    description:
      "AI-powered healthcare platform with real-time patient monitoring, diagnostic tools, and telemedicine capabilities.",
    image: "/placeholder.svg?height=300&width=500",
    industry: "Healthcare",
    type: "Full Platform",
    stage: "Startup",
    technologies: ["React", "Node.js", "AI/ML", "AWS", "PostgreSQL"],
    timeline: "8 weeks",
    teamSize: "4 developers",
    metrics: [
      { icon: Users, label: "Active Users", value: "10,000+" },
      { icon: TrendingUp, label: "Uptime", value: "99.9%" },
      { icon: Zap, label: "Performance", value: "50% faster" },
    ],
    results: [
      "Secured $2M Series A funding",
      "10,000+ active healthcare providers",
      "99.9% uptime SLA achieved",
      "50% reduction in diagnosis time",
    ],
    testimonial: {
      text: "PulseCrafts delivered a scalable platform ahead of schedule and helped us secure funding.",
      author: "Rohit Agarwal, Founder",
    },
    featured: true,
    href: "/work/meditrek",
    liveUrl: "https://meditrek.com",
  },
  {
    id: 2,
    title: "Kindly - Fintech MVP",
    description: "Complete fintech platform for peer-to-peer payments with advanced security and compliance features.",
    image: "/placeholder.svg?height=300&width=500",
    industry: "Fintech",
    type: "MVP Development",
    stage: "Startup",
    technologies: ["Next.js", "PostgreSQL", "Stripe", "Vercel", "TypeScript"],
    timeline: "8 weeks",
    teamSize: "3 developers",
    metrics: [
      { icon: TrendingUp, label: "Funding Raised", value: "$2M" },
      { icon: Users, label: "Users", value: "5,000+" },
      { icon: Zap, label: "Time to Market", value: "8 weeks" },
    ],
    results: ["MVP to market in 8 weeks", "Raised $2M Series A", "5,000+ active users", "PCI DSS compliant"],
    testimonial: {
      text: "They took our idea from wireframes to a live MVP that helped us raise our first round.",
      author: "Sarah Lopez, CEO",
    },
    featured: true,
    href: "/work/kindly",
    liveUrl: "https://kindly.app",
  },
  {
    id: 3,
    title: "FleetForm - Logistics Platform",
    description:
      "Complete platform refactoring with microservices architecture for improved scalability and performance.",
    image: "/placeholder.svg?height=300&width=500",
    industry: "Logistics",
    type: "Refactoring",
    stage: "Scale-up",
    technologies: ["TypeScript", "Microservices", "Docker", "Kubernetes", "Redis"],
    timeline: "12 weeks",
    teamSize: "5 developers",
    metrics: [
      { icon: Zap, label: "Performance", value: "3x faster" },
      { icon: TrendingUp, label: "Scalability", value: "10x" },
      { icon: Users, label: "Downtime", value: "Zero" },
    ],
    results: [
      "3x performance improvement",
      "10x scalability increase",
      "Zero downtime migration",
      "50% reduction in server costs",
    ],
    testimonial: {
      text: "They write clean, modular code and hit every milestone. Trusted them with critical refactoring.",
      author: "Thomas Mueller, CTO",
    },
    href: "/work/fleetform",
    liveUrl: "https://fleetform.io",
  },
  {
    id: 4,
    title: "Learnova - EdTech Platform",
    description:
      "AI-powered learning platform with personalized content delivery and advanced analytics for educators.",
    image: "/placeholder.svg?height=300&width=500",
    industry: "Education",
    type: "Full Platform",
    stage: "Scale-up",
    technologies: ["React", "Python", "AI/ML", "AWS", "MongoDB"],
    timeline: "14 weeks",
    teamSize: "6 developers",
    metrics: [
      { icon: Users, label: "Students", value: "25,000+" },
      { icon: TrendingUp, label: "Engagement", value: "+40%" },
      { icon: Zap, label: "Load Time", value: "2x faster" },
    ],
    results: [
      "25,000+ active students",
      "40% increase in engagement",
      "2x faster load times",
      "AI-powered personalization",
    ],
    testimonial: {
      text: "They think like product partners and helped us optimize both UX and performance.",
      author: "Nikita Sen, Head of Product",
    },
    href: "/work/learnova",
    liveUrl: "https://learnova.edu",
  },
  {
    id: 5,
    title: "ShopFlow - E-commerce Platform",
    description:
      "Modern e-commerce platform with advanced inventory management and multi-vendor marketplace capabilities.",
    image: "/placeholder.svg?height=300&width=500",
    industry: "E-commerce",
    type: "Full Platform",
    stage: "Enterprise",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis", "AWS"],
    timeline: "16 weeks",
    teamSize: "7 developers",
    metrics: [
      { icon: TrendingUp, label: "Revenue", value: "+150%" },
      { icon: Users, label: "Vendors", value: "500+" },
      { icon: Zap, label: "Page Speed", value: "90+ score" },
    ],
    results: ["150% revenue increase", "500+ active vendors", "90+ PageSpeed score", "Multi-region deployment"],
    testimonial: {
      text: "Exceptional technical expertise with real business understanding.",
      author: "Maria Garcia, VP Engineering",
    },
    href: "/work/shopflow",
    liveUrl: "https://shopflow.com",
  },
  {
    id: 6,
    title: "ConnectAI - SaaS Platform",
    description:
      "AI-powered customer service platform with natural language processing and automated response generation.",
    image: "/placeholder.svg?height=300&width=500",
    industry: "SaaS",
    type: "AI Integration",
    stage: "Startup",
    technologies: ["React", "Python", "OpenAI", "Langchain", "Pinecone"],
    timeline: "10 weeks",
    teamSize: "4 developers",
    metrics: [
      { icon: Zap, label: "Response Time", value: "80% faster" },
      { icon: Users, label: "Customers", value: "1,000+" },
      { icon: TrendingUp, label: "Accuracy", value: "95%" },
    ],
    results: [
      "80% faster response times",
      "1,000+ business customers",
      "95% AI accuracy rate",
      "24/7 automated support",
    ],
    testimonial: {
      text: "They made AI integration seamless and delivered beyond our expectations.",
      author: "David Kim, Founder",
    },
    href: "/work/connectai",
    liveUrl: "https://connectai.io",
  },
]

export function ProjectsGrid() {
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const featuredProjects = projects.filter((project) => project.featured)
  const regularProjects = projects.filter((project) => !project.featured)

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Our Projects</h2>
          <p className="text-muted-foreground">Showing {projects.length} successful projects</p>
        </div>

        <div className="flex items-center space-x-4">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured First</SelectItem>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="industry">By Industry</SelectItem>
              <SelectItem value="stage">By Company Stage</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-6">Featured Case Studies</h3>
          <div className="space-y-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                    {/* Image */}
                    <div className={`relative aspect-[5/3] lg:aspect-auto ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge className="bg-white/90 text-black">{project.industry}</Badge>
                        <Badge variant="outline" className="bg-white/90">
                          {project.type}
                        </Badge>
                      </div>
                      {project.liveUrl && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="absolute top-4 right-4 bg-white/90 hover:bg-white"
                          asChild
                        >
                          <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Live
                          </Link>
                        </Button>
                      )}
                    </div>

                    {/* Content */}
                    <CardContent
                      className={`p-8 flex flex-col justify-center ${index % 2 === 1 ? "lg:col-start-1" : ""}`}
                    >
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                        </div>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="bg-blue-50 dark:bg-blue-900/20">
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-4">
                          {project.metrics.map((metric) => {
                            const Icon = metric.icon
                            return (
                              <div key={metric.label} className="text-center">
                                <Icon className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                                <div className="font-bold text-lg">{metric.value}</div>
                                <div className="text-xs text-muted-foreground">{metric.label}</div>
                              </div>
                            )
                          })}
                        </div>

                        {/* Testimonial */}
                        <div className="bg-secondary/30 rounded-lg p-4">
                          <p className="text-sm italic mb-2">"{project.testimonial.text}"</p>
                          <p className="text-xs text-muted-foreground">— {project.testimonial.author}</p>
                        </div>

                        {/* Timeline & CTA */}
                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{project.timeline}</span>
                            </div>
                            <span>•</span>
                            <span>{project.teamSize}</span>
                          </div>
                          <Button asChild>
                            <Link href={project.href}>
                              Case Study
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Regular Projects */}
      <div>
        <h3 className="text-xl font-semibold mb-6">More Projects</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className="bg-white/90 text-black text-xs">{project.industry}</Badge>
                  </div>
                  {project.liveUrl && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="absolute top-3 right-3 bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                      asChild
                    >
                      <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </Button>
                  )}
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                        <Link href={project.href}>{project.title}</Link>
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Key Metric */}
                    <div className="text-center py-2 bg-secondary/30 rounded">
                      <div className="font-bold text-blue-600">{project.metrics[0].value}</div>
                      <div className="text-xs text-muted-foreground">{project.metrics[0].label}</div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="text-xs text-muted-foreground">{project.timeline}</div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={project.href}>
                          View Case
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" size="lg">
          Load More Projects
        </Button>
      </div>
    </div>
  )
}
