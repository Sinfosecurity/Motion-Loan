"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { DollarSign, CheckCircle, Clock, FileText, CreditCard, AlertCircle, Download, Phone, Mail } from "lucide-react"
import Link from "next/link"

// Mock loan data
const loanData = {
  id: "APP-001",
  applicant: "John Smith",
  amount: 15000,
  purpose: "Debt Consolidation",
  status: "approved",
  submittedAt: "2024-01-15T10:30:00Z",
  approvedAt: "2024-01-15T14:20:00Z",
  apr: 12.99,
  term: 36,
  monthlyPayment: 532.45,
  nextSteps: [
    "Review and sign loan agreement",
    "Verify bank account for disbursement",
    "Funds will be deposited within 1 business day",
  ],
  timeline: [
    {
      step: "Application Submitted",
      status: "completed",
      date: "2024-01-15T10:30:00Z",
      description: "Your loan application has been received and is being processed.",
    },
    {
      step: "Identity Verification",
      status: "completed",
      date: "2024-01-15T11:15:00Z",
      description: "Your identity has been successfully verified.",
    },
    {
      step: "Credit Check",
      status: "completed",
      date: "2024-01-15T12:00:00Z",
      description: "Credit report reviewed and scored.",
    },
    {
      step: "Underwriting Review",
      status: "completed",
      date: "2024-01-15T13:30:00Z",
      description: "Application reviewed and approved by our underwriting team.",
    },
    {
      step: "Loan Approval",
      status: "completed",
      date: "2024-01-15T14:20:00Z",
      description: "Congratulations! Your loan has been approved.",
    },
    {
      step: "Document Signing",
      status: "current",
      date: null,
      description: "Please review and sign your loan agreement to proceed.",
    },
    {
      step: "Funds Disbursement",
      status: "pending",
      date: null,
      description: "Funds will be deposited to your account after document signing.",
    },
  ],
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "approved":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "pending":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
    case "declined":
      return "bg-red-100 text-red-800 hover:bg-red-100"
    case "review":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

const getStepIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="w-5 h-5 text-green-600" />
    case "current":
      return <Clock className="w-5 h-5 text-blue-600" />
    case "pending":
      return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
    default:
      return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
  }
}

export default function LoanStatusPage({ params }: { params: { id: string } }) {
  const [showFullTimeline, setShowFullTimeline] = useState(false)

  const completedSteps = loanData.timeline.filter((step) => step.status === "completed").length
  const totalSteps = loanData.timeline.length
  const progress = (completedSteps / totalSteps) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">LoanFlow</span>
          </Link>
          <div className="flex items-center gap-4">
            <Badge variant="outline">Application {loanData.id}</Badge>
            <Button variant="outline" size="sm" asChild>
              <Link href="/profile">My Profile</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Status Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold">Loan Application Status</h1>
              <p className="text-muted-foreground">Application ID: {loanData.id}</p>
            </div>
            <Badge className={getStatusColor(loanData.status)}>
              {loanData.status.charAt(0).toUpperCase() + loanData.status.slice(1)}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>
                {completedSteps} of {totalSteps} steps completed
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Loan Details */}
            <Card>
              <CardHeader>
                <CardTitle>Loan Details</CardTitle>
                <CardDescription>Your approved loan information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Loan Amount</div>
                    <div className="text-2xl font-bold">${loanData.amount.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">APR</div>
                    <div className="text-2xl font-bold">{loanData.apr}%</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Term</div>
                    <div className="text-lg font-semibold">{loanData.term} months</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Monthly Payment</div>
                    <div className="text-lg font-semibold">${loanData.monthlyPayment}</div>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Purpose</div>
                  <div className="font-medium">{loanData.purpose}</div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Application Timeline</CardTitle>
                    <CardDescription>Track your loan application progress</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowFullTimeline(!showFullTimeline)}
                    className="bg-transparent"
                  >
                    {showFullTimeline ? "Show Less" : "Show All"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loanData.timeline.slice(0, showFullTimeline ? undefined : 4).map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        {getStepIcon(step.status)}
                        {index < loanData.timeline.length - 1 && <div className="w-px h-8 bg-border mt-2" />}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{step.step}</h4>
                          {step.date && (
                            <span className="text-sm text-muted-foreground">
                              {new Date(step.date).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Next Steps */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Next Steps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {loanData.nextSteps.map((step, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{step}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Sign Loan Agreement
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Download Documents
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Update Bank Account
                </Button>
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
                <CardDescription>Our support team is here to assist you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  Call (555) 123-4567
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
