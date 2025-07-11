import { Badge } from "@/components/ui/badge"
export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20 section-padding">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            ⚡ Since 2018
          </Badge>
          <h1 className="heading-1">
            From Passionate <span className="gradient-text">Spark</span> to Scalable Vision
          </h1>
          <p className="body-large">
            At PulseCrafts, our journey began with a simple but powerful idea, 
            to build high-performance digital solutions that don't just function, 
            but fuel innovation. What started as a small team of developers passionate 
            about clean code and creative problem-solving has grown into a full-stack 
            premium web development company helping businesses and SMEs worldwide 
            scale their technology with confidence. We create solutions that enhance 
            online visibility, drive user engagement and deliver measurable ROI.
          </p>
        </div>
      </div>
    </section>
  )
}
