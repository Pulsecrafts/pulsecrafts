"use client"

import { useState } from "react"
import {
  FiShare2,
  FiX,
  FiMail,
  FiMessageCircle,
  FiFacebook,
  FiLinkedin,
  FiInstagram
  , FiPhone,
  FiUser
} from "react-icons/fi";
import { Button } from "@/components/ui/button"

export default function FloatingContactSocialButtons() {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleWhatsApp = () => {
    window.open("https://wa.me/917847813449?text=Hi%20PulseCrafts%2C%20I%27m%20interested%20in%20your%20services", "_blank")
    setIsExpanded(false)
  }

  const handleEmail = () => {
    window.open("mailto:sales@pulsecrafts.com", "_blank")
    setIsExpanded(false)
  }

  const handleCall = () => {
    window.open("tel:+17847813449", "_blank")
    setIsExpanded(false)
  }

  const handleSocial = (platform: string, url: string) => {
    // Track social media clicks for analytics
    if (typeof window !== "undefined" && (window as any).gtag) {
      ; (window as any).gtag("event", "social_click", {
        social_platform: platform,
        social_action: "click",
        social_target: url,
      })
    }
    window.open(url, "_blank", "noopener,noreferrer")
    setIsExpanded(false)
  }

  const socialAccounts = {
    facebook: "https://facebook.com/",
    instagram: "https://www.instagram.com/pulsecraftssolutions",
    twitter: "https://x.com/pulsecrafts_llc",
    linkedin: "https://www.linkedin.com/company/pulsecrafts-solutions/",
  }

  return (
    <>
      {/* Mobile Layout - Single Button */}
      <div className="lg:hidden fixed right-4 bottom-6 z-40">
        <div className="flex flex-col items-end">
          {/* Expanded Menu */}
          <div
            className={`mb-4 transition-all duration-500 ease-in-out ${isExpanded
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-8 scale-95 pointer-events-none"
              }`}
          >
            <div className="backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 p-4 min-w-[280px]">
              {/* Social Media Section */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <FiUser className="h-4 w-4 text-[#FF9933]" />
                  <h4 className="text-sm font-semibold text-white">Follow Us</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => handleSocial("facebook", socialAccounts.facebook)}
                    className="w-full h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                    title="Follow us on Facebook"
                  >
                    <FiFacebook className="h-4 w-4 mr-2" />
                    Facebook
                  </Button>
                  <Button
                    onClick={() => handleSocial("instagram", socialAccounts.instagram)}
                    className="w-full h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                    title="Follow us on Instagram"
                  >
                    <FiInstagram className="h-4 w-4 mr-2" />
                    Instagram
                  </Button>
                  <Button
                    onClick={() => handleSocial("linkedin", socialAccounts.linkedin)}
                    className="w-full h-10 rounded-xl bg-gradient-to-r from-blue-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                    title="Follow us on Instagram"
                  >
                    <FiLinkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </Button>
                  <Button
                    onClick={() => handleSocial("twitter", socialAccounts.twitter)}
                    className="w-full h-10 rounded-xl bg-sky-500 hover:bg-sky-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                    title="Follow us on Twitter"
                  >
                    <FiX className="h-4 w-4 mr-2" />
                    X
                  </Button>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-4"></div>

              {/* Contact Section */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FiPhone className="h-4 w-4 text-[#FF9933]" />
                  <h4 className="text-sm font-semibold text-white">Contact Us</h4>
                </div>
                <div className="space-y-2">
                  <Button
                    onClick={handleWhatsApp}
                    className="w-full h-10 rounded-xl bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                    title="WhatsApp Chat"
                  >
                    <FiMessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp Chat
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={handleEmail}
                      className="w-full h-10 rounded-xl bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                      title="Send Email"
                    >
                      <FiMail className="h-4 w-4 mr-1" />
                      Email
                    </Button>
                    <Button
                      onClick={handleCall}
                      className="w-full h-10 rounded-xl bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm"
                      title="Call Now"
                    >
                      <FiPhone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Single Toggle Button */}
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 ${isExpanded ? "rotate-45" : ""
              }`}
            title="Contact & Social"
          >
            {isExpanded ? <FiX className="h-6 w-6" /> : <FiShare2 className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Desktop Layout - Single Button with Larger Menu */}
      <div className="hidden lg:flex lg:fixed lg:right-6 lg:top-1/2 lg:transform lg:-translate-y-1/2 lg:z-40">
        <div className="flex flex-col items-end">
          {/* Expanded Menu */}
          <div
            className={`mb-6 transition-all duration-500 ease-in-out ${isExpanded
              ? "opacity-100 translate-x-0 scale-100"
              : "opacity-0 translate-x-8 scale-95 pointer-events-none"
              }`}
          >
            <div className="backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 p-6 min-w-[320px]">
              {/* Social Media Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <FiUser className="h-5 w-5 text-[#FF9933]" />
                  <h4 className="text-base font-semibold text-white">Follow Us</h4>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => handleSocial("facebook", socialAccounts.facebook)}
                    className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                    title="Follow us on Facebook"
                  >
                    <FiFacebook className="h-5 w-5 mr-2" />
                    Facebook
                  </Button>
                  <Button
                    onClick={() => handleSocial("instagram", socialAccounts.instagram)}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                    title="Follow us on Instagram"
                  >
                    <FiInstagram className="h-5 w-5 mr-2" />
                    Instagram
                  </Button>
                  <Button
                    onClick={() => handleSocial("linkedin", socialAccounts.linkedin)}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                    title="Subscribe to YouTube"
                  >
                    <FiLinkedin className="h-5 w-5 mr-2" />
                    LinkedIn
                  </Button>
                  <Button
                    onClick={() => handleSocial("twitter", socialAccounts.twitter)}
                    className="w-full h-12 rounded-xl bg-sky-500 hover:bg-sky-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                    title="Follow us on Twitter"
                  >
                    <FiX className="h-5 w-5 mr-2" />
                    X
                  </Button>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-6"></div>

              {/* Contact Section */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <FiPhone className="h-5 w-5 text-[#FF9933]" />
                  <h4 className="text-base font-semibold text-white">Contact Us</h4>
                </div>
                <div className="space-y-3">
                  <Button
                    onClick={handleWhatsApp}
                    className="w-full h-12 rounded-xl bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                    title="WhatsApp Chat"
                  >
                    <FiMessageCircle className="h-5 w-5 mr-2" />
                    WhatsApp Chat
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={handleEmail}
                      className="w-full h-12 rounded-xl bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                      title="Send Email"
                    >
                      <FiMail className="h-5 w-5 mr-2" />
                      Email
                    </Button>
                    <Button
                      onClick={handleCall}
                      className="w-full h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-medium"
                      title="Call Now"
                    >
                      <FiPhone className="h-5 w-5 mr-2" />
                      Call
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Single Toggle Button - Desktop Size */}
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-purple-600
              text-white shadow-xl transition-all duration-300 hover:scale-110 ${isExpanded ? "rotate-45" : ""
              }`}
            title="Contact & Social"
          >
            {isExpanded ? <FiX className="h-7 w-7" /> : <FiShare2 className="h-7 w-7" />}
          </Button>
        </div>
      </div>
    </>
  )
}
