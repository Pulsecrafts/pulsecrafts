// "use client"

// import type React from "react"
// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Calendar, Send, DollarSign, IndianRupee, Phone } from "lucide-react"
// import { useToast } from "@/hooks/use-toast"

// interface FormData {
//   firstName: string
//   lastName: string
//   email: string
//   phone: string
//   company: string
//   projectType: string
//   budget: string
//   currency: string
//   timeline: string
//   message: string
//   newsletter: boolean
// }

// const budgetRanges = {
//   USD: [
//     { value: "under-10k", label: "Under $10k" },
//     { value: "10k-25k", label: "$10k - $25k" },
//     { value: "25k-50k", label: "$25k - $50k" },
//     { value: "50k-100k", label: "$50k - $100k" },
//     { value: "over-100k", label: "$100k+" },
//   ],
//   INR: [
//     { value: "under-8l", label: "Under ₹8L" },
//     { value: "8l-20l", label: "₹8L - ₹20L" },
//     { value: "20l-40l", label: "₹20L - ₹40L" },
//     { value: "40l-80l", label: "₹40L - ₹80L" },
//     { value: "over-80l", label: "₹80L+" },
//   ],
// }

// export function ContactForm() {
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formData, setFormData] = useState<FormData>({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     company: "",
//     projectType: "",
//     budget: "",
//     currency: "USD",
//     timeline: "",
//     message: "",
//     newsletter: false,
//   })
//   const { toast } = useToast()

//   const handleInputChange = (field: keyof FormData, value: string | boolean) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }))
//   }

//   const handleCurrencyChange = (currency: string) => {
//     setFormData((prev) => ({
//       ...prev,
//       currency,
//       budget: "", // Reset budget when currency changes
//     }))
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setIsSubmitting(true)

//     try {
//       const response = await fetch("/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       })

//       const result = await response.json()

//       if (result.success) {
//         toast({
//           title: "Message sent!",
//           description: "We'll get back to you within 24 hours.",
//         })

//         // Reset form
//         setFormData({
//           firstName: "",
//           lastName: "",
//           email: "",
//           phone: "",
//           company: "",
//           projectType: "",
//           budget: "",
//           currency: "USD",
//           timeline: "",
//           message: "",
//           newsletter: false,
//         })
//       } else {
//         toast({
//           title: "Error",
//           description: result.error || "Failed to send message. Please try again.",
//           variant: "destructive",
//         })
//       }
//     } catch (error) {
//       console.error("Form submission error:", error)
//       toast({
//         title: "Error",
//         description: "Network error. Please check your connection and try again.",
//         variant: "destructive",
//       })
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <Card className="border-0 shadow-lg">
//       <CardHeader>
//         <CardTitle className="flex items-center space-x-2">
//           <Send className="h-5 w-5 text-blue-600" />
//           <span>Start Your Project</span>
//         </CardTitle>
//       </CardHeader>
//       <CardContent>
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="firstName">First Name *</Label>
//               <Input
//                 id="firstName"
//                 value={formData.firstName}
//                 onChange={(e) => handleInputChange("firstName", e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="lastName">Last Name *</Label>
//               <Input
//                 id="lastName"
//                 value={formData.lastName}
//                 onChange={(e) => handleInputChange("lastName", e.target.value)}
//                 required
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="email">Email *</Label>
//             <Input
//               id="email"
//               type="email"
//               value={formData.email}
//               onChange={(e) => handleInputChange("email", e.target.value)}
//               required
//             />
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="phone">Phone Number</Label>
//             <div className="relative">
//               <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//               <Input
//                 id="phone"
//                 type="tel"
//                 value={formData.phone}
//                 onChange={(e) => handleInputChange("phone", e.target.value)}
//                 className="pl-10"
//                 placeholder="+1 (555) 123-4567"
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="company">Company</Label>
//             <Input
//               id="company"
//               value={formData.company}
//               onChange={(e) => handleInputChange("company", e.target.value)}
//             />
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="projectType">Project Type *</Label>
//             <Select
//               value={formData.projectType}
//               onValueChange={(value) => handleInputChange("projectType", value)}
//               required
//             >
//               <SelectTrigger>
//                 <SelectValue placeholder="Select project type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="full-stack">Full-Stack Development</SelectItem>
//                 <SelectItem value="ai-ml">AI & Machine Learning</SelectItem>
//                 <SelectItem value="devops">DevOps & Cloud</SelectItem>
//                 <SelectItem value="mobile">Mobile Development</SelectItem>
//                 <SelectItem value="consulting">Technical Consulting</SelectItem>
//                 <SelectItem value="other">Other</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="currency">Currency</Label>
//               <Select value={formData.currency} onValueChange={handleCurrencyChange}>
//                 <SelectTrigger>
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="USD">
//                     <div className="flex items-center space-x-2">
//                       <DollarSign className="h-4 w-4" />
//                       <span>USD ($)</span>
//                     </div>
//                   </SelectItem>
//                   <SelectItem value="INR">
//                     <div className="flex items-center space-x-2">
//                       <IndianRupee className="h-4 w-4" />
//                       <span>INR (₹)</span>
//                     </div>
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className="md:col-span-2 space-y-2">
//               <Label htmlFor="budget">Budget Range</Label>
//               <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select budget range" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {budgetRanges[formData.currency as keyof typeof budgetRanges].map((range) => (
//                     <SelectItem key={range.value} value={range.value}>
//                       {range.label}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="timeline">Timeline</Label>
//             <Select value={formData.timeline} onValueChange={(value) => handleInputChange("timeline", value)}>
//               <SelectTrigger>
//                 <SelectValue placeholder="When do you need this completed?" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="asap">ASAP</SelectItem>
//                 <SelectItem value="1-3-months">1-3 months</SelectItem>
//                 <SelectItem value="3-6-months">3-6 months</SelectItem>
//                 <SelectItem value="6-12-months">6-12 months</SelectItem>
//                 <SelectItem value="flexible">Flexible</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="message">Project Details *</Label>
//             <Textarea
//               id="message"
//               placeholder="Tell us about your project, goals, and any specific requirements..."
//               className="min-h-[120px]"
//               value={formData.message}
//               onChange={(e) => handleInputChange("message", e.target.value)}
//               required
//             />
//           </div>

//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id="newsletter"
//               checked={formData.newsletter}
//               onCheckedChange={(checked) => handleInputChange("newsletter", checked as boolean)}
//             />
//             <Label htmlFor="newsletter" className="text-sm">
//               Subscribe to our newsletter for development insights and updates
//             </Label>
//           </div>

//           <div className="flex flex-col sm:flex-row gap-3">
//             <Button
//               type="submit"
//               disabled={isSubmitting}
//               className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//             >
//               {isSubmitting ? "Sending..." : "Send Message"}
//               <Send className="ml-2 h-4 w-4" />
//             </Button>
//             {/* <Button type="button" variant="outline" className="flex-1 bg-transparent">
//               <Calendar className="mr-2 h-4 w-4" />
//               Schedule Call
//             </Button> */}
//           </div>
//         </form>
//       </CardContent>
//     </Card>
//   )
// }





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
import { Calendar, Send, DollarSign, IndianRupee, Phone } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  projectType: string
  budget: string
  currency: string
  timeline: string
  message: string
  newsletter: boolean
}

const budgetRanges = {
  USD: [
    { value: "under-10k", label: "Under $10k" },
    { value: "10k-25k", label: "$10k - $25k" },
    { value: "25k-50k", label: "$25k - $50k" },
    { value: "50k-100k", label: "$50k - $100k" },
    { value: "over-100k", label: "$100k+" },
  ],
  INR: [
    { value: "under-8l", label: "Under ₹8L" },
    { value: "8l-20l", label: "₹8L - ₹20L" },
    { value: "20l-40l", label: "₹20L - ₹40L" },
    { value: "40l-80l", label: "₹40L - ₹80L" },
    { value: "over-80l", label: "₹80L+" },
  ],
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    currency: "USD",
    timeline: "",
    message: "",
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
      budget: "", // Reset budget when currency changes
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Message sent!",
          description: "We'll get back to you within 24 hours.",
        })

        // ✅ Google Ads conversion tracking
        if (typeof window !== "undefined") {
          window.gtag?.("event", "conversion", {
            send_to: "AW-17383462410/9RDaCOKt8PcaEIqsiuFA",
            value: 1.0,
            currency: "INR",
          })
        }

        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          projectType: "",
          budget: "",
          currency: "USD",
          timeline: "",
          message: "",
          newsletter: false,
        })
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to send message. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Form submission error:", error)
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
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Send className="h-5 w-5 text-blue-600" />
          <span>Start Your Project</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              required
            />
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
                className="pl-10"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              value={formData.company}
              onChange={(e) => handleInputChange("company", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectType">Project Type *</Label>
            <Select
              value={formData.projectType}
              onValueChange={(value) => handleInputChange("projectType", value)}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select project type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full-stack">Full-Stack Development</SelectItem>
                <SelectItem value="ai-ml">AI & Machine Learning</SelectItem>
                <SelectItem value="devops">DevOps & Cloud</SelectItem>
                <SelectItem value="mobile">Mobile Development</SelectItem>
                <SelectItem value="consulting">Technical Consulting</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={formData.currency} onValueChange={handleCurrencyChange}>
                <SelectTrigger>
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
              <Label htmlFor="budget">Budget Range</Label>
              <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  {budgetRanges[formData.currency as keyof typeof budgetRanges].map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeline">Timeline</Label>
            <Select value={formData.timeline} onValueChange={(value) => handleInputChange("timeline", value)}>
              <SelectTrigger>
                <SelectValue placeholder="When do you need this completed?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asap">ASAP</SelectItem>
                <SelectItem value="1-3-months">1-3 months</SelectItem>
                <SelectItem value="3-6-months">3-6 months</SelectItem>
                <SelectItem value="6-12-months">6-12 months</SelectItem>
                <SelectItem value="flexible">Flexible</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Project Details *</Label>
            <Textarea
              id="message"
              placeholder="Tell us about your project, goals, and any specific requirements..."
              className="min-h-[120px]"
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="newsletter"
              checked={formData.newsletter}
              onCheckedChange={(checked) => handleInputChange("newsletter", checked as boolean)}
            />
            <Label htmlFor="newsletter" className="text-sm">
              Subscribe to our newsletter for development insights and updates
            </Label>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
