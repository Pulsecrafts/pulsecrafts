"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock, MessageCircle, Calendar } from "lucide-react"


const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "sales@pulsecrafts.com",
    detail: "We typically respond within 24 hours",
    action: "mailto:sales@pulsecrafts.com",
  },
  {
    icon: Phone,
    title: "Call Us (India 🇮🇳)",
    description: "+91 78478 13449",
    detail: "Mon–Fri, 9 AM – 6 PM IST",
    action: "tel:+917847813449",
  },
  {
    icon: Phone,
    title: "Call Us (US 🇺🇸)",
    description: "+1 917 540 1361",
    detail: "Mon–Fri, 9 AM – 6 PM PST",
    action: "tel:+19175401361",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat with our team",
    detail: "Quick response guaranteed",
    action: "https://wa.me/917847813449?text=Hi%20PulseCrafts%2C%20I%27m%20interested%20in%20your%20services",
  },
];


const officeInfo = [
  {
    icon: MapPin,
    title: "Headquarters",
    description: "Sheridan, Wyoming",
    detail: "Remote-first company",
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Mon-Fri, 9 AM - 6 PM",
    detail: "Pacific Standard Time",
  },
  {
    icon: Calendar,
    title: "Response Time",
    description: "Within 24 hours",
    detail: "Usually much faster",
  },
]

export function ContactInfo() {
  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Get in Touch</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <div key={method.title} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{method.title}</h3>
                  <p className="text-blue-600 font-medium mb-1">{method.description}</p>
                  <p className="text-sm text-muted-foreground mb-2">{method.detail}</p>
                  {method.title === "WhatsApp" && (
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => window.open(method.action, "_blank")}
                    >
                      Chat on WhatsApp
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Office Info */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Company Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {officeInfo.map((info) => {
            const Icon = info.icon
            return (
              <div key={info.title} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                  <Icon className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{info.title}</h3>
                  <p className="font-medium mb-1">{info.description}</p>
                  <p className="text-sm text-muted-foreground">{info.detail}</p>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h3 className="font-semibold">Why Choose PulseCrafts?</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-bold text-blue-600">200+</div>
                <div className="text-muted-foreground">Projects Delivered</div>
              </div>
              <div>
                <div className="font-bold text-purple-600">24hrs</div>
                <div className="text-muted-foreground">Response Time</div>
              </div>
              <div>
                <div className="font-bold text-green-600">99.9%</div>
                <div className="text-muted-foreground">Uptime SLA</div>
              </div>
              <div>
                <div className="font-bold text-orange-600">2+ Years</div>
                <div className="text-muted-foreground">Experience</div>
              </div>
            </div>
            <Badge variant="outline" className="bg-white/80">
              ⭐ 4.6/5 Client Rating
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* WhatsApp CTA */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
        <CardContent className="p-6 text-center">
          <h3 className="font-semibold mb-2">Need Quick Help?</h3>
          <p className="text-sm text-muted-foreground mb-4">Get instant support via WhatsApp for urgent queries</p>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white w-full"
            onClick={() =>
              window.open(
                "https://wa.me/917847813449?text=Hi%20PulseCrafts%2C%20I%20need%20quick%20help%20with%20my%20project",
                "_blank",
              )
            }
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Start WhatsApp Chat
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
