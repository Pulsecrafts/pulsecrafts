"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Send, User, Mail, Phone, MapPin, Briefcase, DollarSign, IndianRupee } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { motion } from "framer-motion"

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  location: string
  position: string
  experience: string
  currentRole: string
  expectedSalary: string
  currency: string
  availability: string
  coverLetter: string
  skills: string
  portfolio: string
  privacyAgreement: boolean
  newsletter: boolean
}

const salaryRanges = {
  USD: [
    { value: "60-80k", label: "$60k - $80k" },
    { value: "80-100k", label: "$80k - $100k" },
    { value: "100-120k", label: "$100k - $120k" },
    { value: "120-150k", label: "$120k - $150k" },
    { value: "150-180k", label: "$150k - $180k" },
    { value: "180k+", label: "$180k+" },
  ],
  INR: [
    { value: "5-7l", label: "₹5L - ₹7L" },
    { value: "7-10l", label: "₹7L - ₹10L" },
    { value: "10-15l", label: "₹10L - ₹15L" },
    { value: "15-20l", label: "₹15L - ₹20L" },
    { value: "20-25l", label: "₹20L - ₹25L" },
    { value: "25l+", label: "₹25L+" },
  ],
}

export function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    position: "",
    experience: "",
    currentRole: "",
    expectedSalary: "",
    currency: "USD",
    availability: "full-time",
    coverLetter: "",
    skills: "",
    portfolio: "",
    privacyAgreement: false,
    newsletter: false,
  })
  const { toast } = useToast()

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCurrencyChange = (currency: string) => {
    setFormData((prev) => ({
      ...prev,
      currency,
      expectedSalary: "", // Reset salary when currency changes
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/career", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Application submitted!",
          description: "We'll review your application and get back to you within 5 business days.",
        })

        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          location: "",
          position: "",
          experience: "",
          currentRole: "",
          expectedSalary: "",
          currency: "USD",
          availability: "full-time",
          coverLetter: "",
          skills: "",
          portfolio: "",
          privacyAgreement: false,
          newsletter: false,
        })
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to submit application. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Application submission error:", error)
      toast({
        title: "Error",
        description: "Network error. Please check your connection and try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="apply" className="section-padding bg-secondary/30">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Apply to Join Our Team</h2>
            <p className="body-large">
              Ready to make an impact? Fill out the form below and let's start a conversation about your future with
              PulseCrafts.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="border-0 shadow-2xl bg-background/95 backdrop-blur-sm">
              <CardHeader className="text-center pb-8">
                <CardTitle className="flex items-center justify-center space-x-2 text-2xl">
                  <User className="h-6 w-6 text-blue-600" />
                  <span>Application Form</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <User className="h-5 w-5 text-blue-600" />
                      <span>Personal Information</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          required
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          required
                          className="h-12"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                            className="h-12 pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            className="h-12 pl-10"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location (City, Country) *</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="location"
                          value={formData.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          required
                          className="h-12 pl-10"
                          placeholder="e.g., San Francisco, USA or Mumbai, India"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Professional Information */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold flex items-center space-x-2">
                      <Briefcase className="h-5 w-5 text-blue-600" />
                      <span>Professional Information</span>
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="position">Position Applied For *</Label>
                      <Select
                        value={formData.position}
                        onValueChange={(value) => handleInputChange("position", value)}
                        required
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select a position" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="senior-fullstack">Senior Full-Stack Developer</SelectItem>
                          <SelectItem value="ai-ml-engineer">AI/ML Engineer</SelectItem>
                          <SelectItem value="devops-engineer">DevOps Engineer</SelectItem>
                          <SelectItem value="product-designer">Product Designer</SelectItem>
                          <SelectItem value="technical-writer">Technical Writer</SelectItem>
                          <SelectItem value="business-dev">Business Development Manager</SelectItem>
                          <SelectItem value="other">Other (specify in cover letter)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="experience">Years of Experience *</Label>
                        <Select
                          value={formData.experience}
                          onValueChange={(value) => handleInputChange("experience", value)}
                          required
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select experience level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0-1">0-1 years</SelectItem>
                            <SelectItem value="2-3">2-3 years</SelectItem>
                            <SelectItem value="4-5">4-5 years</SelectItem>
                            <SelectItem value="6-8">6-8 years</SelectItem>
                            <SelectItem value="9-12">9-12 years</SelectItem>
                            <SelectItem value="12+">12+ years</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="currentRole">Current Role</Label>
                        <Input
                          id="currentRole"
                          value={formData.currentRole}
                          onChange={(e) => handleInputChange("currentRole", e.target.value)}
                          className="h-12"
                          placeholder="e.g., Senior Developer at XYZ Corp"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="currency">Currency</Label>
                        <Select value={formData.currency} onValueChange={handleCurrencyChange}>
                          <SelectTrigger className="h-12">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">
                              <div className="flex items-center space-x-2">
                                <DollarSign className="h-4 w-4" />
                                <span>USD ($)</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="INR">
                              <div className="flex items-center space-x-2">
                                <IndianRupee className="h-4 w-4" />
                                <span>INR (₹)</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="expectedSalary">Expected Salary Range</Label>
                        <Select
                          value={formData.expectedSalary}
                          onValueChange={(value) => handleInputChange("expectedSalary", value)}
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select salary range (optional)" />
                          </SelectTrigger>
                          <SelectContent>
                            {salaryRanges[formData.currency as keyof typeof salaryRanges].map((range) => (
                              <SelectItem key={range.value} value={range.value}>
                                {range.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Availability *</Label>
                      <RadioGroup
                        value={formData.availability}
                        onValueChange={(value) => handleInputChange("availability", value)}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="full-time" id="full-time" />
                          <Label htmlFor="full-time">Full-time</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="part-time" id="part-time" />
                          <Label htmlFor="part-time">Part-time</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="contract" id="contract" />
                          <Label htmlFor="contract">Contract</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* Cover Letter */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Cover Letter & Additional Information</h3>
                    <div className="space-y-2">
                      <Label htmlFor="coverLetter">Why do you want to work at PulseCrafts? *</Label>
                      <Textarea
                        id="coverLetter"
                        value={formData.coverLetter}
                        onChange={(e) => handleInputChange("coverLetter", e.target.value)}
                        required
                        className="min-h-[120px] resize-none"
                        placeholder="Tell us about your passion for technology, what excites you about our company, and how you can contribute to our mission..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="skills">Key Skills & Technologies</Label>
                      <Textarea
                        id="skills"
                        value={formData.skills}
                        onChange={(e) => handleInputChange("skills", e.target.value)}
                        className="min-h-[80px] resize-none"
                        placeholder="List your key technical skills, programming languages, frameworks, tools, etc."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="portfolio">Portfolio/GitHub URL</Label>
                      <Input
                        id="portfolio"
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) => handleInputChange("portfolio", e.target.value)}
                        className="h-12"
                        placeholder="https://github.com/yourusername"
                      />
                    </div>
                  </div>

                  {/* Agreements */}
                  <div className="space-y-4">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="privacy"
                        checked={formData.privacyAgreement}
                        onCheckedChange={(checked) => handleInputChange("privacyAgreement", checked as boolean)}
                        required
                      />
                      <Label htmlFor="privacy" className="text-sm leading-relaxed">
                        I agree to the processing of my personal data in accordance with the{" "}
                        <a href="/privacy" className="text-blue-600 hover:underline">
                          Privacy Policy
                        </a>{" "}
                        *
                      </Label>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="newsletter"
                        checked={formData.newsletter}
                        onCheckedChange={(checked) => handleInputChange("newsletter", checked as boolean)}
                      />
                      <Label htmlFor="newsletter" className="text-sm leading-relaxed">
                        I would like to receive updates about job opportunities and company news
                      </Label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Submitting Application...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Send className="h-5 w-5" />
                          <span>Submit Application</span>
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
