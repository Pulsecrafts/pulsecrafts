import { Badge } from "@/components/ui/badge"

export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20 section-padding">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            🚀 Free Consultation
          </Badge>

          <h1 className="heading-1">
            Ready to Build Something <span className="gradient-text">Amazing</span>?
          </h1>

          <p className="body-large">
            Let's discuss your project and see how we can help turn your vision into reality. Schedule a free
            consultation or send us a message — we typically respond within 24 hours.
          </p>
        </div>
      </div>
    </section>
  )
}
