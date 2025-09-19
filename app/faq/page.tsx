"use client"

import { ArrowLeft, Plus, Minus } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        question: "How do I apply for a loan?",
        answer:
          "Simply click 'Apply Now' on our homepage and complete our 5-step application process. You'll need to verify your phone number, complete KYC verification, select your loan product and amount, review the offer, and e-sign the agreement.",
      },
      {
        question: "What documents do I need?",
        answer:
          "You'll need a valid government-issued ID (National ID, Driver's License, or International Passport), proof of income (salary slip, bank statement, or business registration), and a recent passport photograph.",
      },
      {
        question: "How long does approval take?",
        answer:
          "Most applications are processed within 24 hours. Once approved, funds are typically disbursed within 1-2 business days to your bank account.",
      },
    ],
  },
  {
    category: "Loan Products",
    questions: [
      {
        question: "What loan products do you offer?",
        answer:
          "We offer 6 loan products: Pay Day Loan (₦5K-₦50K, 7-30 days), Quick Cash (₦10K-₦100K, 30-90 days), I-Flex (₦50K-₺500K, 3-12 months), I-Motion (₦100K-₦1M, 6-18 months), G-Motion (₦500K-₦2M, 12-24 months), and G-Blaze (₦1M-₦5M, 18-24 months).",
      },
      {
        question: "What are your interest rates?",
        answer:
          "Interest rates vary by loan product and your creditworthiness. Rates range from 5% to 30% per month, with all fees clearly disclosed before you accept any loan offer.",
      },
      {
        question: "Can I repay my loan early?",
        answer:
          "Yes, you can repay your loan early without any prepayment penalties. Early repayment may also help improve your credit score with us for future applications.",
      },
    ],
  },
  {
    category: "Eligibility & Requirements",
    questions: [
      {
        question: "Who can apply for a loan?",
        answer:
          "You must be at least 18 years old, a Nigerian citizen or legal resident, have a valid phone number and email address, and have a verifiable source of income.",
      },
      {
        question: "Do you check credit history?",
        answer:
          "We use alternative credit scoring methods that consider various factors beyond traditional credit history, making our loans accessible to more people.",
      },
      {
        question: "What if I'm self-employed?",
        answer:
          "Self-employed individuals can apply by providing business registration documents, bank statements showing regular income, and other proof of business operations.",
      },
    ],
  },
  {
    category: "Repayment & Account",
    questions: [
      {
        question: "How do I make repayments?",
        answer:
          "You can repay through bank transfer, debit card, or mobile money. We'll send you reminders before your due date, and you can also set up automatic payments.",
      },
      {
        question: "What happens if I miss a payment?",
        answer:
          "Late payments may incur additional fees and affect your credit score. Contact us immediately if you're having difficulty making payments - we're here to help find a solution.",
      },
      {
        question: "How do I access my account?",
        answer:
          "Log in to your borrower portal at /app to view your loan status, payment history, make payments, and manage your account information.",
      },
    ],
  },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-lg">
      <button
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-gray-900">{question}</span>
        {isOpen ? (
          <Minus className="h-5 w-5 text-gray-500 flex-shrink-0" />
        ) : (
          <Plus className="h-5 w-5 text-gray-500 flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-6 pb-4">
          <p className="text-gray-600">{answer}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                MY
              </div>
              <span className="font-semibold text-lg">MotionYield</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Frequently Asked Questions</h1>
            <p className="text-lg text-gray-600 text-pretty">
              Find answers to common questions about our loan products and services.
            </p>
          </div>

          <div className="space-y-12">
            {faqs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">{category.category}</h2>
                <div className="space-y-4">
                  {category.questions.map((faq, faqIndex) => (
                    <FAQItem key={faqIndex} question={faq.question} answer={faq.answer} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-16 text-center bg-red-50 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-4">Still have questions?</h2>
            <p className="text-gray-600 mb-6">Our support team is here to help you with any questions or concerns.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="outline">
                <Link href="/contact">Contact Support</Link>
              </Button>
              <Button asChild className="bg-red-600 hover:bg-red-700">
                <Link href="/apply">Apply for a Loan</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
