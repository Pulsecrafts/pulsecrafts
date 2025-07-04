import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowDown } from "lucide-react"

export function CareersHero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20 section-padding">
            <div className="absolute inset-0 grid-pattern opacity-20" />

            <div className="container relative">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        🚀 We're Hiring
                    </Badge>

                    <h1 className="heading-1">
                        Build the <span className="gradient-text">Future</span> with Us
                    </h1>

                    <p className="body-large">
                        Join a team of passionate developers, designers, and innovators who are shaping the future of technology.
                        We're a remote-first company that values creativity, collaboration, and continuous learning.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        {/* <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              asChild
            >
              <Link href="#positions">
                View Open Positions
                <ArrowDown className="ml-2 h-4 w-4" />
              </Link>
            </Button> */}

                        <Button variant="outline" size="lg"
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" asChild>
                            <Link href="#apply">Apply Now</Link>
                        </Button>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8">
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">50+</div>
                            <div className="text-sm text-muted-foreground">Team Members</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">15+</div>
                            <div className="text-sm text-muted-foreground">Countries</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">100%</div>
                            <div className="text-sm text-muted-foreground">Remote</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold gradient-text">4.9/5</div>
                            <div className="text-sm text-muted-foreground">Employee Rating</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
