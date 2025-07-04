"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

const industries = [
  { id: "healthcare", name: "Healthcare", count: 8 },
  { id: "fintech", name: "Fintech", count: 12 },
  { id: "ecommerce", name: "E-commerce", count: 15 },
  { id: "logistics", name: "Logistics", count: 6 },
  { id: "education", name: "Education", count: 9 },
  { id: "saas", name: "SaaS", count: 18 },
  { id: "marketplace", name: "Marketplace", count: 7 },
  { id: "social", name: "Social Media", count: 5 },
]

const technologies = [
  { id: "react", name: "React" },
  { id: "nextjs", name: "Next.js" },
  { id: "nodejs", name: "Node.js" },
  { id: "python", name: "Python" },
  { id: "typescript", name: "TypeScript" },
  { id: "aws", name: "AWS" },
  { id: "ai", name: "AI/ML" },
  { id: "mobile", name: "Mobile" },
]

const projectTypes = [
  { id: "mvp", name: "MVP Development" },
  { id: "full-platform", name: "Full Platform" },
  { id: "mobile-app", name: "Mobile App" },
  { id: "ai-integration", name: "AI Integration" },
  { id: "refactoring", name: "Refactoring" },
  { id: "consulting", name: "Consulting" },
]

const companyStages = [
  { id: "startup", name: "Startup" },
  { id: "scaleup", name: "Scale-up" },
  { id: "enterprise", name: "Enterprise" },
  { id: "agency", name: "Agency" },
]

export function ProjectFilters() {
  return (
    <div className="space-y-6">
      {/* Active Filters */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Active Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="flex items-center gap-1">
              Healthcare
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              React
              <X className="h-3 w-3 cursor-pointer" />
            </Badge>
          </div>
          <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
            Clear All
          </Button>
        </CardContent>
      </Card>

      {/* Industries */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Industries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {industries.map((industry) => (
            <div key={industry.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id={industry.id} />
                <label htmlFor={industry.id} className="text-sm cursor-pointer">
                  {industry.name}
                </label>
              </div>
              <span className="text-xs text-muted-foreground">({industry.count})</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Technologies */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Technologies</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {technologies.map((tech) => (
            <div key={tech.id} className="flex items-center space-x-2">
              <Checkbox id={tech.id} />
              <label htmlFor={tech.id} className="text-sm cursor-pointer">
                {tech.name}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Project Types */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Project Types</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {projectTypes.map((type) => (
            <div key={type.id} className="flex items-center space-x-2">
              <Checkbox id={type.id} />
              <label htmlFor={type.id} className="text-sm cursor-pointer">
                {type.name}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Company Stage */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Company Stage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {companyStages.map((stage) => (
            <div key={stage.id} className="flex items-center space-x-2">
              <Checkbox id={stage.id} />
              <label htmlFor={stage.id} className="text-sm cursor-pointer">
                {stage.name}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
