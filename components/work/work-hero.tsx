import { Badge } from "@/components/ui/badge"

export function WorkHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20 section-padding">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            🚀 100+ Projects Delivered
          </Badge>

          <h1 className="heading-1">
            Our <span className="gradient-text">Work</span> Speaks for Itself
          </h1>

          <p className="body-large">
            From startup MVPs that secured funding to enterprise platforms serving millions of users, explore our
            portfolio of successful projects and the impact we've created for our clients.
          </p>
        </div>
      </div>
    </section>
  )
}
