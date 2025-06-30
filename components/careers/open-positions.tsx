"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Users } from "lucide-react"
import { motion } from "framer-motion"

const positions = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$120k - $160k",
    experience: "5+ years",
    description:
      "Lead the development of scalable web applications using React, Node.js, and modern cloud technologies.",
    requirements: [
      "5+ years of full-stack development experience",
      "Expert knowledge of React, Node.js, TypeScript",
      "Experience with cloud platforms (AWS, Azure, GCP)",
      "Strong understanding of system design and architecture",
    ],
    skills: ["React", "Node.js", "TypeScript", "AWS", "PostgreSQL"],
    urgent: true,
  },
  {
    id: 2,
    title: "AI/ML Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$130k - $180k",
    experience: "4+ years",
    description: "Build and deploy machine learning models and AI-powered features for our client projects.",
    requirements: [
      "4+ years of ML/AI development experience",
      "Strong Python skills and ML frameworks",
      "Experience with LLMs and OpenAI APIs",
      "Knowledge of MLOps and model deployment",
    ],
    skills: ["Python", "TensorFlow", "PyTorch", "OpenAI", "MLOps"],
    urgent: false,
  },
  {
    id: 3,
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$110k - $150k",
    experience: "4+ years",
    description: "Design and maintain scalable infrastructure, CI/CD pipelines, and monitoring systems.",
    requirements: [
      "4+ years of DevOps/Infrastructure experience",
      "Expert knowledge of Docker, Kubernetes",
      "Experience with cloud platforms and IaC",
      "Strong automation and scripting skills",
    ],
    skills: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD"],
    urgent: false,
  },
  {
    id: 4,
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    salary: "$90k - $130k",
    experience: "3+ years",
    description: "Create beautiful, user-centered designs for web and mobile applications across various industries.",
    requirements: [
      "3+ years of product design experience",
      "Proficiency in Figma, Adobe Creative Suite",
      "Strong understanding of UX principles",
      "Experience with design systems",
    ],
    skills: ["Figma", "UI/UX", "Design Systems", "Prototyping"],
    urgent: false,
  },
  {
    id: 5,
    title: "Technical Writer",
    department: "Marketing",
    location: "Remote",
    type: "Part-time",
    salary: "$60k - $80k",
    experience: "2+ years",
    description: "Create technical documentation, blog posts, and educational content for developers.",
    requirements: [
      "2+ years of technical writing experience",
      "Strong understanding of web technologies",
      "Excellent written communication skills",
      "Experience with developer documentation",
    ],
    skills: ["Technical Writing", "Documentation", "Markdown", "Git"],
    urgent: false,
  },
  {
    id: 6,
    title: "Business Development Manager",
    department: "Sales",
    location: "Remote",
    type: "Full-time",
    salary: "$80k - $120k + Commission",
    experience: "3+ years",
    description:
      "Drive business growth by identifying new opportunities and building relationships with potential clients.",
    requirements: [
      "3+ years of B2B sales experience",
      "Experience in tech/software industry",
      "Strong communication and negotiation skills",
      "Track record of meeting sales targets",
    ],
    skills: ["Sales", "Business Development", "CRM", "Negotiation"],
    urgent: false,
  },
]

export function OpenPositions() {
  return (
    <section id="positions" className="section-padding">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Open Positions</h2>
          <p className="body-large max-w-2xl mx-auto">
            We're always looking for talented individuals to join our team. Find your next opportunity and help us build
            amazing products.
          </p>
        </div>

        <div className="grid gap-6">
          {positions.map((position, index) => (
            <motion.div
              key={position.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-xl">{position.title}</CardTitle>
                        {position.urgent && (
                          <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Urgent</Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground">{position.description}</p>
                    </div>
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 lg:w-auto">
                      Apply Now
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Job Details */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{position.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{position.type}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span>{position.salary}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{position.experience}</span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="font-semibold mb-2">Required Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {position.skills.map((skill) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {position.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <Badge variant="secondary">{position.department}</Badge>
                    <span className="text-sm text-muted-foreground">Posted 2 days ago</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Don't see a position that fits?</p>
          <Button variant="outline" size="lg" className="bg-background/80 backdrop-blur-sm">
            Send Us Your Resume
          </Button>
        </div>
      </div>
    </section>
  )
}
