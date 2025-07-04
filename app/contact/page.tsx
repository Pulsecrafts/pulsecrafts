import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { FAQSection } from "@/components/contact/faq-section"

export const metadata: Metadata = {
  title: "Contact Us - Start Your Project",
  description:
    "Ready to build something amazing? Get in touch with our team for a free consultation. We're here to help turn your ideas into reality.",
  openGraph: {
    title: "Contact Us - Start Your Project | PulseCrafts",
    description: "Get in touch with our team for a free consultation.",
    images: ["/og-contact.jpg"],
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <main>
        <ContactHero />
        <div className="container py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
        <FAQSection />
      </main>
    </div>
  )
}


