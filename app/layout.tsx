import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import Script from "next/script"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "PulseCrafts - Full-Stack Development & AI Solutions",
    template: "%s | PulseCrafts",
  },
  description:
    "Transform your ideas into scalable digital solutions. Expert full-stack development, AI integration, and DevOps services for startups and enterprises.",
  keywords: [
    "full-stack development",
    "AI solutions",
    "React development",
    "Node.js",
    "DevOps",
    "software consulting",
    "startup development",
  ],
  authors: [{ name: "PulseCrafts" }],
  creator: "PulseCrafts",
  publisher: "PulseCrafts",
  metadataBase: new URL("https://www.pulsecrafts.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "hi-IN": "/hi",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pulsecrafts.com",
    title: "PulseCrafts - Full-Stack Development & AI Solutions",
    description: "Transform your ideas into scalable digital solutions with expert development services.",
    siteName: "PulseCrafts",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PulseCrafts - Full-Stack Development & AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseCrafts - Full-Stack Development & AI Solutions",
    description: "Transform your ideas into scalable digital solutions with expert development services.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: 'v0.dev'
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PulseCrafts",
  url: "https://www.pulsecrafts.com",
  logo: "https://www.pulsecrafts.com/logo.png",
  description: "Full-stack development and AI solutions for startups and enterprises.",
  foundingDate: "2018",
  sameAs: [
    "https://www.linkedin.com/company/pulsecrafts",
    "https://github.com/pulsecrafts",
    "https://twitter.com/pulsecrafts",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-555-0123",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  areaServed: "Worldwide",
  serviceType: ["Software Development", "AI Solutions", "DevOps", "Technical Consulting"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Header />
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>

        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID');
            fbq('track', 'PageView');
          `}
        </Script>
      </body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import Script from "next/script"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import FloatingContactSocialButtons from "@/components/floating-contact-buttons"
import FloatingContactButtons from "@/components/floating-contact-buttons"
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "PulseCrafts - Full-Stack Development & AI Solutions",
    template: "%s | PulseCrafts",
  },
  description:
    "Transform your ideas into scalable digital solutions. Expert full-stack development, AI integration, and DevOps services for startups and enterprises.",
  keywords: [
    "full-stack development",
    "AI solutions",
    "React development",
    "Node.js",
    "DevOps",
    "software consulting",
    "startup development",
  ],
  authors: [{ name: "PulseCrafts" }],
  creator: "PulseCrafts",
  publisher: "PulseCrafts",
  metadataBase: new URL("https://www.pulsecrafts.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "hi-IN": "/hi",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pulsecrafts.com",
    title: "PulseCrafts - Full-Stack Development & AI Solutions",
    description: "Transform your ideas into scalable digital solutions with expert development services.",
    siteName: "PulseCrafts",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PulseCrafts - Full-Stack Development & AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseCrafts - Full-Stack Development & AI Solutions",
    description: "Transform your ideas into scalable digital solutions with expert development services.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: 'v0.dev'
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PulseCrafts",
  url: "https://www.pulsecrafts.com",
  logo: "https://www.pulsecrafts.com/logo.png",
  description: "Full-stack development and AI solutions for startups and enterprises.",
  foundingDate: "2018",
  sameAs: [
    "https://www.linkedin.com/company/pulsecrafts",
    "https://github.com/pulsecrafts",
    "https://twitter.com/pulsecrafts",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-555-0123",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  areaServed: "Worldwide",
  serviceType: ["Software Development", "AI Solutions", "DevOps", "Technical Consulting"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Header />
          {children}
          <FloatingContactButtons />
          <Footer />
          <Toaster />

        </ThemeProvider>

        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID');
            fbq('track', 'PageView');
          `}
        </Script>
      </body>
    </html>
  )
}
