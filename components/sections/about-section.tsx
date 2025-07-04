"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, Heart, Users } from "lucide-react"
import { motion } from "framer-motion"

const values = [
  {
    icon: Heart,
    title: "Passion-Driven",
    description: "Every piece is created with love and dedication to the craft",
  },
  {
    icon: Award,
    title: "Quality First",
    description: "We never compromise on materials or craftsmanship",
  },
  {
    icon: Users,
    title: "Community Focus",
    description: "Supporting local artisans and sustainable practices",
  },
]

export function AboutSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              <h2 className="heading-2">Crafting Stories, One Piece at a Time</h2>
              <p className="body-large">
                Founded in 2018, PulseCrafts began as a small workshop with a big dream: to preserve traditional
                craftsmanship while creating contemporary pieces that bring joy to everyday life.
              </p>
              <p className="text-muted-foreground">
                Today, we work with over 50 skilled artisans across the globe, each bringing their unique heritage and
                expertise to our collection. Every product tells a story of tradition, innovation, and the human touch
                that makes it special.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-4">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={value.title}
                    className="flex items-start space-x-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 rounded-lg flex items-center justify-center">
                      <Icon className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <Button variant="outline" size="lg" className="bg-white/80 backdrop-blur-sm" asChild>
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Images */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <Card className="overflow-hidden">
                  <div className="aspect-[3/4] relative">
                    <Image
                      src="/placeholder.svg?height=400&width=300"
                      alt="Artisan at work"
                      fill
                      className="object-cover"
                    />
                  </div>
                </Card>
                <Card className="overflow-hidden">
                  <div className="aspect-square relative">
                    <Image
                      src="/placeholder.svg?height=300&width=300"
                      alt="Handcrafted details"
                      fill
                      className="object-cover"
                    />
                  </div>
                </Card>
              </div>
              <div className="space-y-4 pt-8">
                <Card className="overflow-hidden">
                  <div className="aspect-square relative">
                    <Image
                      src="/placeholder.svg?height=300&width=300"
                      alt="Workshop environment"
                      fill
                      className="object-cover"
                    />
                  </div>
                </Card>
                <Card className="overflow-hidden">
                  <div className="aspect-[3/4] relative">
                    <Image
                      src="/placeholder.svg?height=400&width=300"
                      alt="Finished products"
                      fill
                      className="object-cover"
                    />
                  </div>
                </Card>
              </div>
            </div>

            {/* Floating Card */}
            <Card className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm shadow-xl border-0">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">50+</div>
                  <div className="text-sm text-muted-foreground">Skilled Artisans</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
