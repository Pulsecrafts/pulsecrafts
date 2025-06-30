interface ContactEmailData {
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
  submittedAt: string
}

interface ApplicationEmailData {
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
  applicationId: string
  submittedAt: string
}

export function generateContactEmailTemplate(data: ContactEmailData): string {
  const budgetDisplay =
    data.budget && data.currency ? `${data.budget} (${data.currency})` : data.budget || "Not specified"

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Contact Form Submission - PulseCrafts</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f8fafc;
        }
        
        .container {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .header {
          background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
          color: white;
          padding: 32px 24px;
          text-align: center;
        }
        
        .header h1 {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        
        .header p {
          font-size: 16px;
          opacity: 0.9;
        }
        
        .content {
          padding: 32px 24px;
        }
        
        .section {
          margin-bottom: 32px;
        }
        
        .section:last-child {
          margin-bottom: 0;
        }
        
        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 2px solid #e2e8f0;
        }
        
        .info-grid {
          display: grid;
          gap: 16px;
        }
        
        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        
        .info-label {
          font-weight: 600;
          color: #475569;
          min-width: 120px;
          flex-shrink: 0;
        }
        
        .info-value {
          color: #1e293b;
          word-break: break-word;
        }
        
        .message-box {
          background: #f1f5f9;
          border-left: 4px solid #2563eb;
          padding: 16px;
          border-radius: 0 8px 8px 0;
          margin-top: 8px;
        }
        
        .footer {
          background: #f8fafc;
          padding: 24px;
          text-align: center;
          border-top: 1px solid #e2e8f0;
        }
        
        .footer p {
          color: #64748b;
          font-size: 14px;
        }
        
        .badge {
          display: inline-block;
          background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .priority-high {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
        }
        
        @media (max-width: 600px) {
          .container {
            margin: 0;
            border-radius: 0;
          }
          
          .content {
            padding: 24px 16px;
          }
          
          .header {
            padding: 24px 16px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 New Project Inquiry</h1>
          <p>Someone is interested in working with PulseCrafts!</p>
        </div>
        
        <div class="content">
          <div class="section">
            <div class="section-title">👤 Contact Information</div>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Name:</span>
                <span class="info-value">${data.firstName} ${data.lastName}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Email:</span>
                <span class="info-value">
                  <a href="mailto:${data.email}" style="color: #2563eb; text-decoration: none;">${data.email}</a>
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">Phone:</span>
                <span class="info-value">
                  ${data.phone ? `<a href="tel:${data.phone}" style="color: #2563eb; text-decoration: none;">${data.phone}</a>` : "Not provided"}
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">Company:</span>
                <span class="info-value">${data.company || "Not specified"}</span>
              </div>
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">💼 Project Details</div>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Project Type:</span>
                <span class="info-value">
                  <span class="badge">${data.projectType.replace("-", " ").toUpperCase()}</span>
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">Budget:</span>
                <span class="info-value">${budgetDisplay}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Timeline:</span>
                <span class="info-value">${data.timeline || "Not specified"}</span>
              </div>
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">💬 Project Message</div>
            <div class="message-box">
              ${data.message.replace(/\n/g, "<br>")}
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">📊 Additional Info</div>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Newsletter:</span>
                <span class="info-value">${data.newsletter ? "✅ Yes" : "❌ No"}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Submitted:</span>
                <span class="info-value">${new Date(data.submittedAt).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p>This email was sent from the PulseCrafts contact form.</p>
          <p>Reply directly to this email to respond to ${data.firstName}.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export function generateApplicationEmailTemplate(data: ApplicationEmailData): string {
  const salaryDisplay =
    data.expectedSalary && data.currency
      ? `${data.expectedSalary} (${data.currency})`
      : data.expectedSalary || "Not specified"

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Job Application - PulseCrafts</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f8fafc;
        }
        
        .container {
          max-width: 700px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .header {
          background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
          color: white;
          padding: 32px 24px;
          text-align: center;
        }
        
        .header h1 {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        
        .header p {
          font-size: 16px;
          opacity: 0.9;
        }
        
        .application-id {
          background: rgba(255, 255, 255, 0.2);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          margin-top: 16px;
          display: inline-block;
        }
        
        .content {
          padding: 32px 24px;
        }
        
        .section {
          margin-bottom: 32px;
        }
        
        .section:last-child {
          margin-bottom: 0;
        }
        
        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 2px solid #e2e8f0;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .info-grid {
          display: grid;
          gap: 16px;
        }
        
        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        
        .info-label {
          font-weight: 600;
          color: #475569;
          min-width: 140px;
          flex-shrink: 0;
        }
        
        .info-value {
          color: #1e293b;
          word-break: break-word;
        }
        
        .message-box {
          background: #f1f5f9;
          border-left: 4px solid #2563eb;
          padding: 20px;
          border-radius: 0 8px 8px 0;
          margin-top: 8px;
        }
        
        .skills-box {
          background: #fef3c7;
          border-left: 4px solid #f59e0b;
          padding: 16px;
          border-radius: 0 8px 8px 0;
          margin-top: 8px;
        }
        
        .footer {
          background: #f8fafc;
          padding: 24px;
          text-align: center;
          border-top: 1px solid #e2e8f0;
        }
        
        .footer p {
          color: #64748b;
          font-size: 14px;
          margin-bottom: 8px;
        }
        
        .badge {
          display: inline-block;
          background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .badge-success {
          background: linear-gradient(135deg, #059669 0%, #10b981 100%);
        }
        
        .badge-warning {
          background: linear-gradient(135deg, #d97706 0%, #f59e0b 100%);
        }
        
        .portfolio-link {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
        }
        
        .portfolio-link:hover {
          text-decoration: underline;
        }
        
        @media (max-width: 600px) {
          .container {
            margin: 0;
            border-radius: 0;
          }
          
          .content {
            padding: 24px 16px;
          }
          
          .header {
            padding: 24px 16px;
          }
          
          .info-label {
            min-width: 100px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎯 New Job Application</h1>
          <p>A candidate has applied for a position at PulseCrafts</p>
          <div class="application-id">ID: ${data.applicationId}</div>
        </div>
        
        <div class="content">
          <div class="section">
            <div class="section-title">
              👤 Personal Information
            </div>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Full Name:</span>
                <span class="info-value">${data.firstName} ${data.lastName}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Email:</span>
                <span class="info-value">
                  <a href="mailto:${data.email}" style="color: #2563eb; text-decoration: none;">${data.email}</a>
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">Phone:</span>
                <span class="info-value">${data.phone || "Not provided"}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Location:</span>
                <span class="info-value">${data.location}</span>
              </div>
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">
              💼 Professional Details
            </div>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Position:</span>
                <span class="info-value">
                  <span class="badge">${data.position.replace("-", " ").toUpperCase()}</span>
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">Experience:</span>
                <span class="info-value">
                  <span class="badge-success badge">${data.experience} YEARS</span>
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">Current Role:</span>
                <span class="info-value">${data.currentRole || "Not specified"}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Expected Salary:</span>
                <span class="info-value">${salaryDisplay}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Availability:</span>
                <span class="info-value">
                  <span class="badge-warning badge">${data.availability.toUpperCase()}</span>
                </span>
              </div>
              ${
                data.portfolio
                  ? `
              <div class="info-item">
                <span class="info-label">Portfolio:</span>
                <span class="info-value">
                  <a href="${data.portfolio}" class="portfolio-link" target="_blank">${data.portfolio}</a>
                </span>
              </div>
              `
                  : ""
              }
            </div>
          </div>
          
          ${
            data.skills
              ? `
          <div class="section">
            <div class="section-title">
              🛠️ Skills & Technologies
            </div>
            <div class="skills-box">
              ${data.skills.replace(/\n/g, "<br>")}
            </div>
          </div>
          `
              : ""
          }
          
          <div class="section">
            <div class="section-title">
              💬 Cover Letter
            </div>
            <div class="message-box">
              ${data.coverLetter.replace(/\n/g, "<br>")}
            </div>
          </div>
          
          <div class="section">
            <div class="section-title">
              📊 Application Details
            </div>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Application ID:</span>
                <span class="info-value"><code>${data.applicationId}</code></span>
              </div>
              <div class="info-item">
                <span class="info-label">Submitted:</span>
                <span class="info-value">${new Date(data.submittedAt).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>Next Steps:</strong></p>
          <p>1. Review the application and portfolio</p>
          <p>2. Schedule an initial screening call if interested</p>
          <p>3. Reply directly to this email to contact the candidate</p>
          <br>
          <p>This application was submitted through the PulseCrafts careers page.</p>
        </div>
      </div>
    </body>
    </html>
  `
}
