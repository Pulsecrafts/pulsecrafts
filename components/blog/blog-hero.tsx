import { Badge } from "@/components/ui/badge"

export function BlogHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20 section-padding">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            📚 Knowledge Hub
          </Badge>

          <h1 className="heading-1">
            Development <span className="gradient-text">Insights</span> & Tutorials
          </h1>

          <p className="body-large">
            Stay ahead of the curve with our latest insights on full-stack development, AI integration, DevOps
            practices, and startup technology trends. Written by our team of experienced developers and engineers.
          </p>
        </div>
      </div>
    </section>
  )
}
