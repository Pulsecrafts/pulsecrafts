"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Briefcase, QrCode, Link2, Globe, ArrowRight, CheckCircle, Users, Zap, Clock, Shield } from "lucide-react"
import { motion } from "framer-motion"

const products = [
    {
        icon: Briefcase,
        title: "WorkHire.io",
        subtitle: "Smart Recruitment Platform",
        description:
            "Streamline your hiring process with AI-powered candidate matching, automated workflows, and comprehensive analytics.",
        features: [
            "AI-Powered Candidate Matching",
            "Automated Interview Scheduling",
            "Real-time Collaboration Tools",
            "Advanced Analytics Dashboard",
            "Multi-channel Job Posting",
            "Candidate Pipeline Management",
        ],
        useCases: [
            "HR Teams looking to reduce time-to-hire",
            "Startups scaling their workforce rapidly",
            "Recruitment agencies managing multiple clients",
            "Enterprise companies with complex hiring needs",
        ],
        badge: "Live Product",
        color: "blue",
        stats: [
            { icon: Users, label: "Active Users", value: "10K+" },
            { icon: Clock, label: "Time Saved", value: "60%" },
            { icon: Zap, label: "Faster Hiring", value: "3x" },
        ],
    },
    {
        icon: QrCode, // Or use a custom tools icon
        title: "Quicky.digital",
        subtitle: "Essential Online Tools in One Place",
        description:
            "A modern suite of tools including URL shorteners, QR code generators, image + QR blenders, and more – all built for speed, simplicity, and reliability.",
        features: [
            "Instant URL Shortening",
            "High-Quality QR Code Generator",
            "QR + Image Blending Tool",
            "Secure, Fast, and Shareable Links",
            "Mobile-Optimized Output",
            "No Signup Required for Basic Use",
        ],
        useCases: [
            "Marketers sharing trackable links",
            "Designers embedding QR in visuals",
            "Businesses offering scannable contactless info",
            "Anyone needing quick and reliable online tools",
        ],
        badge: "Live Now",
        color: "green",
        stats: [
            { icon: Zap, label: "Speed", value: "Instant Tools" },
            { icon: QrCode, label: "QRs Generated", value: "10,000+" },
            { icon: Link2, label: "URLs Shortened", value: "50,000+" },
        ],
    }

]

const colorClasses = {
    blue: {
        badge: "bg-blue-600 hover:bg-blue-700 text-white",
        icon: "text-blue-600 dark:text-blue-400",
        bg: "from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-blue-800/20",
        gradient: "from-blue-600 to-blue-700",
    },
    purple: {
        badge: "bg-purple-600 hover:bg-purple-700 text-white",
        icon: "text-purple-600 dark:text-purple-400",
        bg: "from-purple-100 to-purple-50 dark:from-purple-900/30 dark:to-purple-800/20",
        gradient: "from-purple-600 to-purple-700",
    },
    green: {
        badge: "bg-green-600 hover:bg-green-700 text-white",
        icon: "text-green-600 dark:text-green-400",
        bg: "from-green-100 to-green-50 dark:from-green-900/30 dark:to-green-800/20",
        gradient: "from-green-600 to-green-700",
    },
}

export function ProductsGrid() {
    return (
        <section className="section-padding">
            <div className="container">
                <div className="space-y-16">
                    {products.map((product, index) => {
                        const Icon = product.icon
                        const colors = colorClasses[product.color as keyof typeof colorClasses]

                        return (
                            <motion.div
                                key={product.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                viewport={{ once: true }}
                            >
                                <Card className="border-0 shadow-xl bg-gradient-to-br from-background to-secondary/20">
                                    <div className="grid lg:grid-cols-2 gap-8 p-8">
                                        {/* Product Info */}
                                        <div className="space-y-6">
                                            <div className="flex items-start justify-between">
                                                <div
                                                    className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${colors.bg} rounded-xl flex items-center justify-center`}
                                                >
                                                    <Icon className={`h-8 w-8 ${colors.icon}`} />
                                                </div>
                                                <Badge className={colors.badge}>{product.badge}</Badge>
                                            </div>

                                            <div>
                                                <h3 className="text-3xl font-bold mb-2">{product.title}</h3>
                                                <p className="text-lg text-muted-foreground mb-4">{product.subtitle}</p>
                                                <p className="text-muted-foreground">{product.description}</p>
                                            </div>

                                            {/* Stats */}
                                            <div className="grid grid-cols-3 gap-4">
                                                {product.stats.map((stat) => {
                                                    const StatIcon = stat.icon
                                                    return (
                                                        <div key={stat.label} className="text-center p-3 bg-secondary/50 rounded-lg">
                                                            <StatIcon className={`h-5 w-5 mx-auto mb-1 ${colors.icon}`} />
                                                            <div className="font-bold text-sm">{stat.value}</div>
                                                            <div className="text-xs text-muted-foreground">{stat.label}</div>
                                                        </div>
                                                    )
                                                })}
                                            </div>

                                            {/* <div className="flex gap-3">
                        <Button className={`bg-gradient-to-r ${colors.gradient} hover:opacity-90`} asChild>
                          <Link href="/contact">
                            Book a Demo
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="outline" asChild>
                          <Link href="/contact">Talk to Us</Link>
                        </Button>
                      </div> */}
                                        </div>

                                        {/* Features & Use Cases */}
                                        <div className="space-y-6">
                                            <div>
                                                <h4 className="font-semibold mb-3">Key Features</h4>
                                                <div className="space-y-2">
                                                    {product.features.map((feature) => (
                                                        <div key={feature} className="flex items-center space-x-2 text-sm">
                                                            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                                            <span>{feature}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold mb-3">Perfect For</h4>
                                                <div className="space-y-2">
                                                    {product.useCases.map((useCase) => (
                                                        <div key={useCase} className="flex items-start space-x-2 text-sm">
                                                            <ArrowRight className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                                                            <span>{useCase}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>

                <div className="text-center mt-16">
                    <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
                    <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                        Whether you need recruitment solutions or digital transformation tools, our products are designed to
                        accelerate your success.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                            asChild
                        >
                            <Link href="/contact">
                                Schedule a Demo
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="/contact">Get Custom Quote</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
