"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

const categories = [
  { name: "Full-Stack Development", count: 24, color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" },
  {
    name: "AI & Machine Learning",
    count: 18,
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  },
  { name: "DevOps & Cloud", count: 15, color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
  {
    name: "Mobile Development",
    count: 12,
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  },
  { name: "Startup Tech", count: 20, color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" },
  { name: "Best Practices", count: 16, color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200" },
  { name: "Case Studies", count: 8, color: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200" },
  {
    name: "Industry Trends",
    count: 14,
    color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  },
]

const popularTags = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "AI",
  "OpenAI",
  "AWS",
  "Docker",
  "Kubernetes",
  "Python",
  "GraphQL",
  "PostgreSQL",
]

export function BlogCategories() {
  return (
    <div className="space-y-6">
      {/* Search */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Search Articles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." className="pl-10" />
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category) => (
            <div key={category.name} className="flex items-center justify-between">
              <Button variant="ghost" className="h-auto p-0 justify-start text-sm hover:text-blue-600">
                {category.name}
              </Button>
              <Badge variant="secondary" className={`text-xs ${category.color}`}>
                {category.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Popular Tags */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Popular Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="text-xs cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Recent Posts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            "Building Scalable APIs with Node.js",
            "AI Integration Best Practices",
            "DevOps for Startups: A Complete Guide",
          ].map((title) => (
            <div key={title}>
              <Button variant="ghost" className="h-auto p-0 text-left text-sm hover:text-blue-600">
                {title}
              </Button>
              <p className="text-xs text-muted-foreground mt-1">2 days ago</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
