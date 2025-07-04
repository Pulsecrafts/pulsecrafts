"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on complexity and scope. A simple MVP typically takes 6-8 weeks, while more complex applications can take 12-16 weeks. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "What's included in your development services?",
    answer:
      "Our full-stack development includes frontend and backend development, database design, API development, testing, deployment, and documentation. We also provide ongoing support and maintenance options.",
  },
  {
    question: "Do you work with startups or only enterprises?",
    answer:
      "We work with both! We've helped numerous startups build their MVPs and raise funding, while also supporting enterprises with complex technical challenges. Our approach adapts to your company size and needs.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "We specialize in modern web technologies including React, Next.js, Node.js, TypeScript, Python, and cloud platforms like AWS. We also have expertise in AI/ML, mobile development, and DevOps practices.",
  },
  {
    question: "How do you handle project communication?",
    answer:
      "We believe in transparent communication. You'll have regular check-ins, access to project management tools, and direct communication with your development team. We provide weekly progress reports and are always available for questions.",
  },
  {
    question: "What's your pricing model?",
    answer:
      "We offer both fixed-price projects and time & materials arrangements. Pricing depends on project scope, complexity, and timeline. We provide detailed estimates after understanding your requirements during our free consultation.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes! We offer various support and maintenance packages to ensure your application continues to perform optimally. This includes bug fixes, security updates, performance monitoring, and feature enhancements.",
  },
  {
    question: "Can you help with AI integration?",
    answer:
      "We have extensive experience integrating AI solutions including OpenAI/GPT models, custom machine learning models, computer vision, and natural language processing into web and mobile applications.",
  },
]

export function FAQSection() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Frequently Asked Questions</h2>
            <p className="body-large">
              Got questions? We've got answers. Here are some common questions about our services and process.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border-0 shadow-sm rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
