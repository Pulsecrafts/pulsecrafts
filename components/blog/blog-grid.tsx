"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowRight, Eye } from "lucide-react"
import { motion } from "framer-motion"

const blogPosts = [
  {
    id: 1,
    title: "Building Scalable React Applications: Best Practices for 2024",
    excerpt:
      "Learn the latest patterns and techniques for building maintainable React applications that scale with your business needs.",
    image: "/placeholder.svg?height=200&width=400",
    category: "Full-Stack Development",
    author: {
      name: "Alex Chen",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    publishedAt: "2024-01-15",
    readTime: "8 min read",
    views: 1240,
    featured: true,
  },
  {
    id: 2,
    title: "AI Integration in Web Apps: A Practical Guide to OpenAI APIs",
    excerpt:
      "Step-by-step tutorial on integrating OpenAI's GPT models into your web applications with real-world examples.",
    image: "/placeholder.svg?height=200&width=400",
    category: "AI & Machine Learning",
    author: {
      name: "Sarah Rodriguez",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    publishedAt: "2024-01-12",
    readTime: "12 min read",
    views: 2180,
    featured: true,
  },
  {
    id: 3,
    title: "DevOps for Startups: Setting Up CI/CD Pipelines with GitHub Actions",
    excerpt:
      "Complete guide to implementing continuous integration and deployment for your startup's development workflow.",
    image: "/placeholder.svg?height=200&width=400",
    category: "DevOps & Cloud",
    author: {
      name: "Marcus Johnson",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    publishedAt: "2024-01-10",
    readTime: "10 min read",
    views: 980,
  },
  {
    id: 4,
    title: "Next.js 14: New Features and Performance Improvements",
    excerpt:
      "Explore the latest features in Next.js 14 and how they can improve your application's performance and developer experience.",
    image: "/placeholder.svg?height=200&width=400",
    category: "Full-Stack Development",
    author: {
      name: "Priya Patel",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    publishedAt: "2024-01-08",
    readTime: "6 min read",
    views: 1560,
  },
  {
    id: 5,
    title: "Database Design Patterns for Modern Web Applications",
    excerpt:
      "Learn essential database design patterns and when to use them in your web applications for optimal performance.",
    image: "/placeholder.svg?height=200&width=400",
    category: "Best Practices",
    author: {
      name: "Alex Chen",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    publishedAt: "2024-01-05",
    readTime: "15 min read",
    views: 890,
  },
  {
    id: 6,
    title: "Mobile-First Development: React Native vs Flutter in 2024",
    excerpt:
      "Comprehensive comparison of React Native and Flutter for mobile development, including performance benchmarks.",
    image: "/placeholder.svg?height=200&width=400",
    category: "Mobile Development",
    author: {
      name: "Sarah Rodriguez",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    publishedAt: "2024-01-03",
    readTime: "11 min read",
    views: 1320,
  },
]

const categoryColors = {
  "Full-Stack Development": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "AI & Machine Learning": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "DevOps & Cloud": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Mobile Development": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  "Best Practices": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
}

export function BlogGrid() {
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="space-y-12">
      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  <div className="relative aspect-[2/1] overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge
                      className={`absolute top-4 left-4 ${categoryColors[post.category as keyof typeof categoryColors]}`}
                    >
                      {post.category}
                    </Badge>
                  </div>

                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold line-clamp-2 group-hover:text-blue-600 transition-colors">
                        <Link href={`/blog/${post.id}`}>{post.title}</Link>
                      </h3>

                      <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{post.readTime}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="h-4 w-4" />
                            <span>{post.views}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                            <AvatarFallback>
                              {post.author.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{post.author.name}</span>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/blog/${post.id}`}>
                            Read More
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
      )}

      {/* Regular Posts */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge
                    className={`absolute top-3 left-3 text-xs ${categoryColors[post.category as keyof typeof categoryColors]}`}
                  >
                    {post.category}
                  </Badge>
                </div>

                <CardContent className="p-4">
                  <div className="space-y-3">
                    <h3 className="font-semibold line-clamp-2 group-hover:text-blue-600 transition-colors">
                      <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </h3>

                    <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                          <AvatarFallback className="text-xs">
                            {post.author.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium">{post.author.name}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" asChild>
                        <Link href={`/blog/${post.id}`}>
                          Read
                          <ArrowRight className="ml-1 h-2 w-2" />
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
          Load More Articles
        </Button>
      </div>
    </div>
  )
}
