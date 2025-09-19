"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  CreditCard,
  Calendar,
  FileText,
  User,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Download,
} from "lucide-react"
import Link from "next/link"
import { formatCurrency } from "@/lib/products"

// Mock loan data
const mockLoan = {
  id: "APP1234567890",
  status: "funded", // applied, in-review, approved, funded
  principal: 500000,
  monthlyPayment: 95000,
  nextDueDate: "2024-02-15",
  nextDueAmount: 95000,
  totalPaid: 190000,
  remainingBalance: 380000,
  disbursedDate: "2024-01-01",
  maturityDate: "2024-07-01",
  apr: 24,
}

const mockPaymentHistory = [
  {
    id: "1",
    date: "2024-01-15",
    type: "Disbursement",
    amount: 500000,
    status: "completed",
    description: "Loan disbursement to account",
  },
  {
    id: "2",
    date: "2024-01-15",
    type: "Payment",
    amount: -95000,
    status: "completed",
    description: "Monthly payment #1",
  },
  {
    id: "3",
    date: "2024-02-15",
    type: "Payment",
    amount: -95000,
    status: "completed",
    description: "Monthly payment #2",
  },
  {
    id: "4",
    date: "2024-03-15",
    type: "Payment",
    amount: -95000,
    status: "pending",
    description: "Monthly payment #3 (upcoming)",
  },
]

const statusConfig = {
  applied: { color: "bg-blue-500", text: "Applied", icon: Clock },
  "in-review": { color: "bg-yellow-500", text: "In Review", icon: AlertCircle },
  approved: { color: "bg-green-500", text: "Approved", icon: CheckCircle },
  funded: { color: "bg-emerald-500", text: "Funded", icon: CheckCircle },
}

export default function BorrowerPortal() {
  const [activeTab, setActiveTab] = useState("overview")
  const status = statusConfig[mockLoan.status as keyof typeof statusConfig]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "var(--brand-red)" }}
            >
              <span className="text-white font-bold text-sm">MY</span>
            </div>
            <span className="text-xl font-bold text-foreground">Motion Yield Limited</span>
          </Link>
          <div className="flex items-center gap-4">
            <Badge variant="secondary">Welcome back!</Badge>
            <Button variant="outline" size="sm" asChild>
              <Link href="/profile">Profile</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Loan Status Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${status.color}`} />
                  Loan #{mockLoan.id}
                </CardTitle>
                <CardDescription>Status: {status.text}</CardDescription>
              </div>
              <Badge variant="outline" className="text-lg px-4 py-2">
                {formatCurrency(mockLoan.remainingBalance)} remaining
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Next Payment</p>
                <p className="text-2xl font-bold" style={{ color: "var(--brand-red)" }}>
                  {formatCurrency(mockLoan.nextDueAmount)}
                </p>
                <p className="text-sm text-muted-foreground">{mockLoan.nextDueDate}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Monthly Payment</p>
                <p className="text-xl font-semibold">{formatCurrency(mockLoan.monthlyPayment)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Total Paid</p>
                <p className="text-xl font-semibold">{formatCurrency(mockLoan.totalPaid)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">APR</p>
                <p className="text-xl font-semibold">{mockLoan.apr}%</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Loan Progress</span>
                <span>{Math.round((mockLoan.totalPaid / mockLoan.principal) * 100)}% paid</span>
              </div>
              <Progress value={(mockLoan.totalPaid / mockLoan.principal) * 100} className="h-2" />
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Button style={{ backgroundColor: "var(--brand-red)" }} className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Make Payment
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Download Statement
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Calendar className="w-4 h-4" />
                Schedule Payment
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 w-full max-w-md">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Loan Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Loan Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Principal Amount:</span>
                    <span className="font-semibold">{formatCurrency(mockLoan.principal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Disbursed Date:</span>
                    <span>{mockLoan.disbursedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Maturity Date:</span>
                    <span>{mockLoan.maturityDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Interest Rate:</span>
                    <span>{mockLoan.apr}% APR</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-muted-foreground">Remaining Balance:</span>
                    <span className="font-bold text-lg">{formatCurrency(mockLoan.remainingBalance)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-semibold">On Track</p>
                        <p className="text-sm text-muted-foreground">All payments up to date</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Payments Made:</span>
                      <span>2 of 6</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Next Due:</span>
                      <span className="font-semibold">{mockLoan.nextDueDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount Due:</span>
                      <span className="font-semibold" style={{ color: "var(--brand-red)" }}>
                        {formatCurrency(mockLoan.nextDueAmount)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>All disbursements, payments, fees, and interest</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPaymentHistory.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            transaction.type === "Disbursement"
                              ? "bg-green-100"
                              : transaction.status === "completed"
                                ? "bg-blue-100"
                                : "bg-yellow-100"
                          }`}
                        >
                          {transaction.type === "Disbursement" ? (
                            <TrendingUp className="w-5 h-5 text-green-600" />
                          ) : transaction.status === "completed" ? (
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                          ) : (
                            <Clock className="w-5 h-5 text-yellow-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                          {transaction.amount > 0 ? "+" : ""}
                          {formatCurrency(Math.abs(transaction.amount))}
                        </p>
                        <Badge
                          variant={transaction.status === "completed" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Profile & Documents */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Profile & Documents
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Identity Verification</p>
                        <p className="text-sm text-muted-foreground">BVN, ID documents</p>
                      </div>
                    </div>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      Verified
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Income Documents</p>
                        <p className="text-sm text-muted-foreground">Salary slips, bank statements</p>
                      </div>
                    </div>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      Approved
                    </Badge>
                  </div>

                  <Button variant="outline" className="w-full flex items-center gap-2 bg-transparent">
                    <Upload className="w-4 h-4" />
                    Update Documents
                  </Button>
                </CardContent>
              </Card>

              {/* Loan Documents */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Loan Documents
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Loan Agreement</p>
                        <p className="text-sm text-muted-foreground">Signed promissory note</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Repayment Schedule</p>
                        <p className="text-sm text-muted-foreground">Payment dates and amounts</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Monthly Statements</p>
                        <p className="text-sm text-muted-foreground">Payment history and balance</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Support Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
            <CardDescription>We're here to support you throughout your loan journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="flex items-center gap-2 h-auto p-4 bg-transparent">
                <div className="text-left">
                  <p className="font-semibold">Contact Support</p>
                  <p className="text-sm text-muted-foreground">Get help with your account</p>
                </div>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 h-auto p-4 bg-transparent">
                <div className="text-left">
                  <p className="font-semibold">Payment Issues</p>
                  <p className="text-sm text-muted-foreground">Report payment problems</p>
                </div>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 h-auto p-4 bg-transparent">
                <div className="text-left">
                  <p className="font-semibold">FAQ</p>
                  <p className="text-sm text-muted-foreground">Common questions answered</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
