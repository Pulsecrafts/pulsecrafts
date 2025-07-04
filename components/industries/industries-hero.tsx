"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Building2, Zap, GraduationCap, CreditCard } from "lucide-react"
import { motion } from "framer-motion"

export function IndustriesHero() {
  return (
    <section className="relative mt-16 overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge variant="outline" className="mb-6 bg-white/80 backdrop-blur-sm">
              <Zap className="w-3 h-3 mr-1" />
              Industry-Focused Solutions
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Specialized Solutions for
              <span className="block text-blue-600 dark:text-blue-400">Modern Industries</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              We deliver tailored technology solutions for IT Consulting, SaaS platforms, EdTech innovations, and
              FinTech applications with deep industry expertise.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">IT Consulting</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2">
                <Zap className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium">SaaS</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2">
                <GraduationCap className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium">EdTech</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2">
                <CreditCard className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium">FinTech</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                asChild
              >
                <Link href="/contact">
                  Book a Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/80 backdrop-blur-sm" asChild>
                <Link href="/contact">Talk to Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
