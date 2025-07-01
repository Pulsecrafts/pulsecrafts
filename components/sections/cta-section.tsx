"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Calendar, MessageCircle } from "lucide-react"
import { motion } from "framer-motion"

export function CTASection() {
  return (
    <section className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            <CardContent className="p-12 text-center relative">
              <div className="max-w-3xl mx-auto space-y-8">
                <div className="space-y-4">
                  <h2 className="heading-2 text-white">Ready to Build Something Amazing?</h2>
                  <p className="text-xl text-blue-100 leading-relaxed">
                    Let's turn your idea into a scalable digital solution. From MVP to enterprise-scale, we're here to
                    make it happen.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold" asChild>
                    <Link href="/contact">
                      <Calendar className="mr-2 h-5 w-5" />
                      Schedule a Call
                    </Link>
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                    asChild
                  >
                    <Link href="/contact">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Start a Project
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>

                <div className="text-blue-100 text-sm">
                  <p>🚀 Free consultation • No commitment • Quick response</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}



// import { ArrowRight } from "lucide-react"
// import Link from "next/link"

// import { Button } from "@/components/ui/button"

// export function CTASection() {
//   return (
//     <section className="bg-gray-100 py-20">
//       <div className="container mx-auto text-center">
//         <h2 className="text-3xl font-semibold mb-4">Ready to get started?</h2>
//         <p className="text-gray-600 mb-8">
//           Contact us today to learn more about our services and how we can help your business grow.
//         </p>
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <Button
//             size="lg"
//             className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//             asChild
//           >
//             <Link href="/contact">
//               Book a Demo
//               <ArrowRight className="ml-2 h-4 w-4" />
//             </Link>
//           </Button>
//           <Button size="lg" variant="outline" className="bg-white/80 backdrop-blur-sm" asChild>
//             <Link href="/contact">Talk to Us</Link>
//           </Button>
//         </div>
//       </div>
//     </section>
//   )
// }
