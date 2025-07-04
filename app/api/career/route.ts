import { type NextRequest, NextResponse } from "next/server"
import { transporter } from "@/email"
import { generateApplicationEmailTemplate } from "@/lib/email-templates"

interface ApplicationFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  location: string
  position: string
  experience: string
  currentRole?: string
  expectedSalary?: string
  currency: string
  availability: string
  coverLetter: string
  skills?: string
  portfolio?: string
  privacyAgreement?: boolean
  newsletter?: boolean
}

export async function POST(request: NextRequest) {
  try {
    const body: ApplicationFormData = await request.json()

    const requiredFields = [
      "firstName",
      "lastName",
      "email",
      "location",
      "position",
      "experience",
      "availability",
      "coverLetter",
    ]
    const missingFields = requiredFields.filter((field) => !body[field as keyof ApplicationFormData])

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

    const validPositions = [
      "senior-fullstack",
      "ai-ml-engineer",
      "devops-engineer",
      "product-designer",
      "technical-writer",
      "business-dev",
      "other",
    ]
    if (!validPositions.includes(body.position)) {
      return NextResponse.json({ success: false, error: "Invalid position selected" }, { status: 400 })
    }

    const validExperience = ["0-1", "2-3", "4-5", "6-8", "9-12", "12+"]
    if (!validExperience.includes(body.experience)) {
      return NextResponse.json({ success: false, error: "Invalid experience level" }, { status: 400 })
    }

    const validAvailability = ["full-time", "part-time", "contract"]
    if (!validAvailability.includes(body.availability)) {
      return NextResponse.json({ success: false, error: "Invalid availability option" }, { status: 400 })
    }

    const validCurrencies = ["USD", "INR"]
    if (body.currency && !validCurrencies.includes(body.currency)) {
      return NextResponse.json({ success: false, error: "Invalid currency" }, { status: 400 })
    }

    if (body.portfolio) {
      try {
        new URL(body.portfolio)
      } catch {
        return NextResponse.json({ success: false, error: "Invalid portfolio URL format" }, { status: 400 })
      }
    }

    if (body.coverLetter.length < 50) {
      return NextResponse.json(
        { success: false, error: "Cover letter must be at least 50 characters" },
        { status: 400 },
      )
    }

    const submittedAt = new Date().toISOString()
    const applicationId = `APP_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const emailData = {
      ...body,
      applicationId,
      submittedAt,
    }

    // Generate beautiful HTML email template
    const htmlTemplate = generateApplicationEmailTemplate(emailData)

    // Send email using transporter
    await transporter.sendMail({
      from: `"${body.firstName} ${body.lastName}" <${process.env.EMAIL}>`,
      to: "sales@pulsecrafts.com", // Replace with HR/recipient email
      subject: `🎯 New Job Application - ${body.position.replace("-", " ").toUpperCase()}`,
      html: htmlTemplate,
      // Fallback plain text version
      text: `
        New Job Application - ${body.position}
        
        Application ID: ${applicationId}
        
        Personal Information:
        Name: ${body.firstName} ${body.lastName}
        Email: ${body.email}
        Phone: ${body.phone || "N/A"}
        Location: ${body.location}
        
        Professional Details:
        Position: ${body.position}
        Experience: ${body.experience} years
        Current Role: ${body.currentRole || "N/A"}
        Expected Salary: ${body.expectedSalary ? `${body.expectedSalary} (${body.currency})` : "N/A"}
        Availability: ${body.availability}
        Portfolio: ${body.portfolio || "N/A"}
        
        Skills:
        ${body.skills || "N/A"}
        
        Cover Letter:
        ${body.coverLetter}
        
        Submitted: ${submittedAt}
      `,
    })

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted and email sent successfully",
        data: {
          applicationId,
          submittedAt,
          position: body.position,
          status: "received",
        },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Application submission error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 })
}
