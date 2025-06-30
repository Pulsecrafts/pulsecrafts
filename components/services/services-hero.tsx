import { Badge } from "@/components/ui/badge"

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20 section-padding">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            ⚡ End-to-End Solutions
          </Badge>

          <h1 className="heading-1">
            Services That <span className="gradient-text">Scale</span> Your Vision
          </h1>

          <p className="body-large">
            From MVP development to enterprise-scale solutions, we provide the technical expertise to build, deploy, and
            scale your digital products with confidence. Our full-stack approach ensures seamless integration across all
            layers of your technology stack.
          </p>
        </div>
      </div>
    </section>
  )
}
