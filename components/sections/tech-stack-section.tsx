"use client"

import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaTree,
} from "react-icons/fa"
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiVuedotjs,
  SiExpress,
  SiFastapi,
  SiGraphql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiSupabase,
  SiPrisma,
  SiVercel,
  SiKubernetes,
  SiGithubactions,
  SiOpenai,
  SiTensorflow,
  SiPytorch,
  SiLangchain,
} from "react-icons/si"
import { IconType } from "react-icons"

const techStack = {
  frontend: [
    { name: "React", icon: FaReact, category: "Framework" },
    { name: "Next.js", icon: SiNextdotjs, category: "Framework" },
    { name: "TypeScript", icon: SiTypescript, category: "Language" },
    { name: "Tailwind CSS", icon: SiTailwindcss, category: "Styling" },
    { name: "Vue.js", icon: SiVuedotjs, category: "Framework" },
  ],
  backend: [
    { name: "Node.js", icon: FaNodeJs, category: "Runtime" },
    { name: "Python", icon: FaPython, category: "Language" },
    { name: "Express", icon: SiExpress, category: "Framework" },
    { name: "FastAPI", icon: SiFastapi, category: "Framework" },
    { name: "GraphQL", icon: SiGraphql, category: "API" },
  ],
  database: [
    { name: "PostgreSQL", icon: SiPostgresql, category: "SQL" },
    { name: "MongoDB", icon: SiMongodb, category: "NoSQL" },
    { name: "Redis", icon: SiRedis, category: "Cache" },
    { name: "Supabase", icon: SiSupabase, category: "BaaS" },
    { name: "Prisma", icon: SiPrisma, category: "ORM" },
  ],
  cloud: [
    { name: "AWS", icon: FaAws, category: "Cloud" },
    { name: "Vercel", icon: SiVercel, category: "Platform" },
    { name: "Docker", icon: FaDocker, category: "Container" },
    { name: "Kubernetes", icon: SiKubernetes, category: "Orchestration" },
    { name: "GitHub Actions", icon: SiGithubactions, category: "CI/CD" },
  ],
  ai: [
    { name: "OpenAI", icon: SiOpenai, category: "LLM" },
    { name: "TensorFlow", icon: SiTensorflow, category: "ML" },
    { name: "PyTorch", icon: SiPytorch, category: "ML" },
    { name: "Langchain", icon: SiLangchain, category: "Framework" },
    { name: "Pinecone", icon: FaTree, category: "Vector DB" }, // Using symbolic icon
  ],
}

const categoryColors = {
  Framework: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Language: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Styling: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  Runtime: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  API: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  SQL: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  NoSQL: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  Cache: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  BaaS: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
  ORM: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
  Cloud: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Platform: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Container: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  Orchestration: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  "CI/CD": "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  LLM: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  ML: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "Vector DB": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
}

export function TechStackSection() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Our Tech Stack</h2>
          <p className="body-large max-w-2xl mx-auto">
            We use cutting-edge technologies and proven frameworks to build scalable, maintainable, and performant
            solutions.
          </p>
        </div>

        <div className="space-y-12">
          {Object.entries(techStack).map(([category, technologies], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold capitalize mb-2">{category}</h3>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {technologies.map((tech, index) => {
                  const Icon = tech.icon as IconType
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <div className="group relative">
                        <div className="bg-background border rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:scale-105">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-2 mb-2">
                              <Icon className="w-5 h-5" />
                              <span className="font-semibold text-sm">{tech.name}</span>
                            </div>
                            <Badge
                              variant="secondary"
                              className={`text-xs ${
                                categoryColors[tech.category as keyof typeof categoryColors] ||
                                "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {tech.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Don't see your preferred technology? We're always learning and adapting.
          </p>
          <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
            ⚡ Always Evolving Our Stack
          </Badge>
        </div>
      </div>
    </section>
  )
}
