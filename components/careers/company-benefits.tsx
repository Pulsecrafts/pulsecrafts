"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Calendar, GraduationCap, Shield, Heart, Trophy, Laptop } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  {
    category: "Compensation & Equity",
    icon: DollarSign,
    items: [
      "Competitive salary based on experience",
      "Equity participation in company growth",
      "Annual performance bonuses",
      "Salary reviews every 6 months",
    ],
  },
  {
    category: "Time Off & Flexibility",
    icon: Calendar,
    items: ["Unlimited paid time off", "Flexible working hours", "Remote work from anywhere", "4-day work week option"],
  },
//   {
//     category: "Learning & Development",
//     icon: GraduationCap,
//     items: [
//       "$2,000 annual learning budget",
//       "Conference and workshop attendance",
//       "Internal mentorship program",
//       "Access to online learning platforms",
//     ],
//   },
//   {
//     category: "Health & Wellness",
//     icon: Shield,
//     items: [
//       "Premium health insurance",
//       "Mental health support",
//       "Gym membership reimbursement",
//       "Annual health checkups",
//     ],
//   },
//   {
//     category: "Work Setup",
//     icon: Laptop,
//     items: [
//       "$3,000 home office setup budget",
//       "Latest MacBook Pro or equivalent",
//       "High-quality monitor and peripherals",
//       "Ergonomic furniture allowance",
//     ],
//   },
  {
    category: "Team & Culture",
    icon: Heart,
    items: [
      "Annual team retreats",
      "Monthly virtual team events",
      "Peer recognition programs",
      "Open and transparent culture",
    ],
  },
]

export function CompanyBenefits() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Comprehensive Benefits</h2>
          <p className="body-large max-w-2xl mx-auto">
            We invest in our team's success and well-being with a comprehensive benefits package designed to support you
            both professionally and personally.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-blue-600" />
                      </div>
                      <span className="text-lg">{benefit.category}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {benefit.items.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm">
                          <span className="text-green-500 mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full px-6 py-3">
            <Trophy className="h-5 w-5 text-blue-600" />
            <span className="font-medium">Rated #1 Best Place to Work in Tech 2024</span>
          </div>
        </div> */}
      </div>
    </section>
  )
}
