import { type NextRequest, NextResponse } from "next/server"
import { transporter } from "@/email"
import { generateContactEmailTemplate } from "@/lib/email-templates"

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  company?: string
  projectType: string
  budget?: string
  currency: string
  timeline?: string
  message: string
  newsletter?: boolean
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()

    const requiredFields = ["firstName", "lastName", "email", "projectType", "message"]
    const missingFields = requiredFields.filter((field) => !body[field as keyof ContactFormData])

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
          missingFields,
        },
        { status: 400 },
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email format",
        },
        { status: 400 },
      )
    }

    // Validate phone number format if provided
    if (body.phone && body.phone.trim()) {
      const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
      const cleanPhone = body.phone.replace(/[\s\-$$$$]/g, "")
      if (!phoneRegex.test(cleanPhone)) {
        return NextResponse.json(
          {
            success: false,
            error: "Invalid phone number format",
          },
          { status: 400 },
        )
      }
    }

    const validProjectTypes = ["full-stack", "ai-ml", "devops", "mobile", "consulting", "other"]
    if (!validProjectTypes.includes(body.projectType)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid project type",
        },
        { status: 400 },
      )
    }

    const validCurrencies = ["USD", "INR"]
    if (body.currency && !validCurrencies.includes(body.currency)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid currency",
        },
        { status: 400 },
      )
    }

    const submittedAt = new Date().toISOString()

    const emailData = {
      ...body,
      submittedAt,
    }

    // Generate beautiful HTML email template
    const htmlTemplate = generateContactEmailTemplate(emailData)

    // Send email using transporter
    await transporter.sendMail({
      from: `"${body.firstName} ${body.lastName}" <${process.env.EMAIL}>`,
      to: "sales@pulsecrafts.com", // replace with your actual email
      subject: `🚀 New Project Inquiry - ${body.projectType.replace("-", " ").toUpperCase()}`,
      html: htmlTemplate,
      // Fallback plain text version
      text: `
        New Contact Form Submission
        
        Name: ${body.firstName} ${body.lastName}
        Email: ${body.email}
        Company: ${body.company || "N/A"}
        Project Type: ${body.projectType}
        Budget: ${body.budget ? `${body.budget} (${body.currency})` : "N/A"}
        Timeline: ${body.timeline || "N/A"}
        Newsletter: ${body.newsletter ? "Yes" : "No"}
        
        Message:
        ${body.message}
        
        Submitted: ${submittedAt}
      `,
    })

    return NextResponse.json(
      {
        success: true,
        message: "Contact form submitted and email sent successfully",
        data: {
          id: `contact_${Date.now()}`,
          submittedAt,
        },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Contact form submission error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 })
}
