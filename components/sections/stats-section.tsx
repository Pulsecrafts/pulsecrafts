"use client"

import { motion } from "framer-motion"

const stats = [
  {
    number: "100+",
    label: "Projects Delivered",
    description: "Successful launches",
  },
  {
    number: "50+",
    label: "Happy Clients",
    description: "Startups to Enterprise",
  },
  {
    number: "8 weeks",
    label: "Average MVP",
    description: "Time to Market",
  },
  {
    number: "99.9%",
    label: "Uptime SLA",
    description: "Production Systems",
  },
]

export function StatsSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Proven Track Record</h2>
          <p className="body-large max-w-2xl mx-auto">
            Numbers that matter. Our commitment to quality, speed, and reliability has helped dozens of companies
            achieve their technical goals.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="space-y-2">
                <div className="text-3xl lg:text-4xl font-bold gradient-text">{stat.number}</div>
                <div className="font-semibold text-lg">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
