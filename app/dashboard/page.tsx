"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DollarSign, Plus, TrendingUp, Calendar, CreditCard, FileText, Eye } from "lucide-react"
import Link from "next/link"

// Mock user loans data
const userLoans = [
  {
    id: "LOAN-001",
    amount: 15000,
    purpose: "Debt Consolidation",
    status: "active",
    balance: 12450,
    nextPayment: 532.45,
    nextPaymentDate: "2024-02-15",
    apr: 12.99,
    term: 36,
    paymentsRemaining: 28,
  },
  {
    id: "APP-002",
    amount: 25000,
    purpose: "Home Improvement",
    status: "approved",
    balance: 25000,
    nextPayment: 0,
    nextPaymentDate: null,
    apr: 10.99,
    term: 60,
    paymentsRemaining: 60,
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
    case "approved":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Approved</Badge>
    case "pending":
      return <Badge variant="secondary">Pending</Badge>
    case "paid":
      return <Badge variant="outline">Paid Off</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

export default function DashboardPage() {
  const totalBalance = userLoans.reduce((sum, loan) => sum + loan.balance, 0)
  const nextPayment = userLoans.find((loan) => loan.status === "active")?.nextPayment || 0
  const activeLoans = userLoans.filter((loan) => loan.status === "active").length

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
            <Button asChild>
              <Link href="/apply">
                <Plus className="w-4 h-4 mr-2" />
                Apply for Loan
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/profile">Profile</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's an overview of your loans and account activity.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalBalance.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Across {activeLoans} active loan{activeLoans !== 1 ? "s" : ""}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${nextPayment.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Due February 15, 2024</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Credit Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">720</div>
              <p className="text-xs text-green-600">+5 from last month</p>
            </CardContent>
          </Card>
        </div>

        {/* My Loans */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>My Loans</CardTitle>
                <CardDescription>Manage your current loans and applications</CardDescription>
              </div>
              <Button variant="outline" asChild className="bg-transparent">
                <Link href="/apply">Apply for New Loan</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Loan ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Next Payment</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userLoans.map((loan) => (
                  <TableRow key={loan.id}>
                    <TableCell className="font-medium">{loan.id}</TableCell>
                    <TableCell>${loan.amount.toLocaleString()}</TableCell>
                    <TableCell>{loan.purpose}</TableCell>
                    <TableCell>{getStatusBadge(loan.status)}</TableCell>
                    <TableCell>${loan.balance.toLocaleString()}</TableCell>
                    <TableCell>
                      {loan.nextPayment > 0 ? (
                        <div>
                          <div className="font-medium">${loan.nextPayment}</div>
                          <div className="text-xs text-muted-foreground">
                            {loan.nextPaymentDate && new Date(loan.nextPaymentDate).toLocaleDateString()}
                          </div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/status/${loan.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-medium">Make Payment</div>
                <div className="text-sm text-muted-foreground">Pay your loan</div>
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-medium">View Statements</div>
                <div className="text-sm text-muted-foreground">Download documents</div>
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Plus className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-medium">New Application</div>
                <div className="text-sm text-muted-foreground">Apply for another loan</div>
              </div>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-medium">Credit Score</div>
                <div className="text-sm text-muted-foreground">Monitor your score</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
