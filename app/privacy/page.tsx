import { ArrowLeft, Shield, Eye, Lock, Database } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PrivacyPage() {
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
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Privacy Policy</h1>
            <p className="text-lg text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          {/* Privacy Principles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Shield className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Data Protection</h3>
              <p className="text-sm text-gray-600">
                Your data is encrypted and protected with industry-standard security.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Eye className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Transparency</h3>
              <p className="text-sm text-gray-600">We're clear about what data we collect and how we use it.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Lock className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Your Control</h3>
              <p className="text-sm text-gray-600">
                You have control over your personal information and privacy settings.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Database className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Minimal Data</h3>
              <p className="text-sm text-gray-600">We only collect data that's necessary for our services.</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Personal Information</h3>
                  <p className="text-gray-600 mb-2">When you apply for a loan, we collect:</p>
                  <ul className="list-disc pl-6 text-gray-600 space-y-1">
                    <li>Full name, date of birth, and contact information</li>
                    <li>Government-issued ID and verification documents</li>
                    <li>Employment and income information</li>
                    <li>Bank account details for loan disbursement</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Usage Information</h3>
                  <p className="text-gray-600">
                    We automatically collect information about how you use our platform, including device information,
                    IP address, and usage patterns to improve our services and prevent fraud.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Process and evaluate loan applications</li>
                <li>Verify your identity and prevent fraud</li>
                <li>Communicate with you about your account and loans</li>
                <li>Improve our services and develop new features</li>
                <li>Comply with legal and regulatory requirements</li>
                <li>Report to credit bureaus as permitted by law</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-semibold mb-4">Information Sharing</h2>
              <p className="text-gray-600 mb-4">
                We do not sell your personal information. We may share your information with:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Service providers who help us operate our platform</li>
                <li>Credit bureaus and financial institutions for verification</li>
                <li>Law enforcement when required by law</li>
                <li>Third parties with your explicit consent</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
              <p className="text-gray-600 mb-4">We implement robust security measures to protect your information:</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>256-bit SSL encryption for all data transmission</li>
                <li>Secure data storage with regular backups</li>
                <li>Multi-factor authentication for account access</li>
                <li>Regular security audits and monitoring</li>
                <li>Employee training on data protection practices</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
              <p className="text-gray-600 mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Access and review your personal information</li>
                <li>Request corrections to inaccurate information</li>
                <li>Request deletion of your data (subject to legal requirements)</li>
                <li>Opt out of marketing communications</li>
                <li>File a complaint with relevant authorities</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border">
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-gray-600 mb-4">
                If you have questions about this Privacy Policy or want to exercise your rights:
              </p>
              <ul className="list-none text-gray-600 space-y-2">
                <li>
                  <strong>Email:</strong> privacy@motionyield.com
                </li>
                <li>
                  <strong>Phone:</strong> +234 (0) 123 456 7890
                </li>
                <li>
                  <strong>Address:</strong> Motion Yield Limited, Lagos, Nigeria
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
