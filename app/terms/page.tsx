import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-balance">Terms of Service</h1>

          <div className="prose prose-gray max-w-none">
            <p className="text-lg text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="bg-white rounded-xl p-8 shadow-sm border mb-8">
              <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
              <p className="text-gray-600 mb-4">
                By accessing and using MotionYield's services, you agree to be bound by these Terms of Service and all
                applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from
                using our services.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border mb-8">
              <h2 className="text-2xl font-semibold mb-4">2. Loan Services</h2>
              <p className="text-gray-600 mb-4">
                MotionYield provides various loan products including Pay Day Loans, Quick Cash, I-Flex, I-Motion,
                G-Motion, and G-Blaze. Each loan product has specific terms, interest rates, and repayment schedules
                that will be clearly disclosed before you accept any loan offer.
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Loan amounts range from ₦5,000 to ₦5,000,000</li>
                <li>Interest rates vary by product and creditworthiness</li>
                <li>Repayment terms range from 7 days to 24 months</li>
                <li>All fees and charges are disclosed upfront</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border mb-8">
              <h2 className="text-2xl font-semibold mb-4">3. Eligibility Requirements</h2>
              <p className="text-gray-600 mb-4">To be eligible for our services, you must:</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Be at least 18 years old</li>
                <li>Be a Nigerian citizen or legal resident</li>
                <li>Have a valid Nigerian phone number and email address</li>
                <li>Provide accurate and complete information</li>
                <li>Have a verifiable source of income</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Repayment Obligations</h2>
              <p className="text-gray-600 mb-4">
                You agree to repay all loans according to the agreed schedule. Late payments may result in additional
                fees and may affect your credit score. We reserve the right to report payment history to credit bureaus.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border mb-8">
              <h2 className="text-2xl font-semibent mb-4">5. Privacy and Data Protection</h2>
              <p className="text-gray-600 mb-4">
                Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and
                protect your personal information.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Limitation of Liability</h2>
              <p className="text-gray-600 mb-4">
                MotionYield Limited shall not be liable for any indirect, incidental, special, consequential, or
                punitive damages arising from your use of our services.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-semibold mb-4">7. Contact Information</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <ul className="list-none text-gray-600 space-y-2">
                <li>
                  <strong>Email:</strong> support@motionyield.com
                </li>
                <li>
                  <strong>Phone:</strong> +234 (0) 123 456 7890
                </li>
                <li>
                  <strong>Address:</strong> Lagos, Nigeria
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
