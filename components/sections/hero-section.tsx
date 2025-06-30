"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, Code, Zap, Users } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container section-padding relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                ⚡ Trusted by 10+ Startups & Enterprises
              </Badge>

              <h1 className="heading-1">
                From <span className="gradient-text">Idea</span> to Impact
                <br />
                We Build What Matters
              </h1>

              <p className="body-large max-w-2xl mx-auto">
                Transform your vision into scalable digital solutions. Expert full-stack development, AI integration,
                and DevOps services that help startups and enterprises ship faster and scale smarter.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Code className="h-4 w-4 text-blue-500" />
                <span>Clean, Scalable Code</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-purple-500" />
                <span>8-Week MVP Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-green-500" />
                <span>Dedicated Team</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                asChild
              >
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button variant="outline" size="lg" className="bg-background/80 backdrop-blur-sm">
                <Play className="mr-2 h-4 w-4" />
                View Our Work
              </Button>
            </div>

            {/* Social Proof */}
            {/* <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-4">Trusted by innovative companies</p>
              <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
               
                <div className="h-8 w-24 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  Meditrek
                </div>
                <div className="h-8 w-24 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  Kindly
                </div>
                <div className="h-8 w-24 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  FleetForm
                </div>
                <div className="h-8 w-24 bg-muted rounded flex items-center justify-center text-xs font-medium">
                  Learnova
                </div>
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>

      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-1000" />
    </section>
  )
}
