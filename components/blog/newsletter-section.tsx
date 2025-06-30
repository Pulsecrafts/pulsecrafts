"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Mail } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubscribing(true)

    // Simulate subscription
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: "Subscribed!",
      description: "You'll receive our latest insights in your inbox.",
    })

    setEmail("")
    setIsSubscribing(false)
  }

  return (
    <section className="section-padding bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700">
      <div className="container">
        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
          <CardContent className="p-12 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Stay Updated</h2>
                <p className="text-muted-foreground text-lg">
                  Get the latest development insights, tutorials, and industry trends delivered to your inbox weekly.
                  Join 5,000+ developers who trust our content.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  {isSubscribing ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>

              <p className="text-sm text-muted-foreground">
                No spam, ever. Unsubscribe at any time. Read our{" "}
                <a href="/privacy" className="text-blue-600 hover:underline">
                  privacy policy
                </a>
                .
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
