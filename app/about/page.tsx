import { ArrowLeft, Shield, Users, Award, Target } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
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
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">About MotionYield</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty">
              We're revolutionizing access to credit in Nigeria by providing fast, transparent, and affordable loans to
              individuals and businesses.
            </p>
          </div>

          {/* Company Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border mb-12">
            <h2 className="text-2xl font-semibold mb-6">Our Company</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-3">Motion Yield Limited</h3>
                <p className="text-gray-600 mb-4">Registered in Nigeria with RC Number: 1203033</p>
                <p className="text-gray-600">
                  We are a licensed financial technology company committed to providing innovative lending solutions
                  that empower Nigerians to achieve their financial goals.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3">Our Mission</h3>
                <p className="text-gray-600">
                  To democratize access to credit by leveraging technology to provide fast, fair, and transparent
                  financial services that help our customers build better financial futures.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Shield className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Security First</h3>
              <p className="text-sm text-gray-600">
                Your data and financial information are protected with bank-level security.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Users className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Customer Focused</h3>
              <p className="text-sm text-gray-600">
                Every decision we make is centered around improving your experience.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Award className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Excellence</h3>
              <p className="text-sm text-gray-600">
                We strive for excellence in everything we do, from technology to customer service.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <Target className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Innovation</h3>
              <p className="text-sm text-gray-600">
                We continuously innovate to provide better, faster, and more accessible financial solutions.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-red-50 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-4">Ready to Get Started?</h2>
            <p className="text-gray-600 mb-6">
              Join thousands of Nigerians who trust MotionYield for their lending needs.
            </p>
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700">
              <Link href="/apply">Apply for a Loan</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
