import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"
const footerLinks = {
  services: [
    { name: "Full-Stack Development", href: "/contact" },
    { name: "AI & Machine Learning", href: "/contact" },
    { name: "DevOps & Cloud", href: "/contact" },
    { name: "Mobile Development", href: "/contact" },
    { name: "Technical Consulting", href: "/contact" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Product", href: "/product" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
  // resources: [
  //   { name: "Case Studies", href: "/case-studies" },
  //   { name: "Tech Stack", href: "/tech-stack" },
  //   { name: "Open Source", href: "/open-source" },
  //   { name: "Documentation", href: "/docs" },
  //   { name: "API Reference", href: "/api" },
  // ],
  // legal: [
  //   { name: "Privacy Policy", href: "/privacy" },
  //   { name: "Terms of Service", href: "/terms" },
  //   { name: "Cookie Policy", href: "/cookies" },
  //   { name: "Security", href: "/security" },
  // ],
}

const socialLinks = [
  { name: "GitHub", href: "https://github.com/pulsecrafts", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/company/pulsecrafts", icon: Linkedin },
  { name: "Twitter", href: "https://twitter.com/pulsecrafts", icon: Twitter },
]

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t">
      <div className="container">
        {/* Newsletter Section */}
        <div className="py-12 border-b">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="heading-3 mb-4">Stay Updated</h3>
            <p className="body-large mb-6">
              Get the latest insights on full-stack development, AI trends, and startup tech delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input type="email" placeholder="Enter your email" className="flex-1" />
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-3">No spam. Unsubscribe at any time.</p>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 flex items-center justify-center">
                  <Image src={'/logo.png'} width={200}
                    height={200} alt="logo">
                  </Image>
                </div>
                <span className="font-bold text-xl">PulseCrafts</span>
              </Link>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Transforming ideas into scalable digital solutions. Full-stack development, AI integration, and DevOps
                services for startups and enterprises.
              </p>

              {/* Contact Info */}
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>Remote-First • Sheridan, Wyoming</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">US: +1 917 540 1361</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">India: +91 78478 13449</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>sales@pulsecrafts.com</span>
                </div>
              </div>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            {/* <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div> */}

            {/* Legal Links */}
            {/* <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div> */}
          </div>
        </div>

        {/* Bottom Section */}
        <Separator />
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} PulseCrafts. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{social.name}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
