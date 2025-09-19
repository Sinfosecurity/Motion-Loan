"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, ArrowRight, Shield, Clock, Upload, Phone, Mail } from "lucide-react"
import Link from "next/link"
import { products, formatCurrency } from "@/lib/products"
import { sendOtp, submitKyc, getOffer, acceptOffer } from "@/lib/api"
import { trackApplicationStep } from "@/lib/analytics"

const steps = [
  { id: 1, title: "Account", description: "Verify phone or email" },
  { id: 2, title: "KYC", description: "Identity verification" },
  { id: 3, title: "Product & Amount", description: "Choose loan details" },
  { id: 4, title: "Review Offer", description: "Review terms" },
  { id: 5, title: "E-sign", description: "Accept & sign" },
]

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [appId, setAppId] = useState("")
  const [offer, setOffer] = useState(null)

  const [formData, setFormData] = useState({
    // Step 1: Account
    contactMethod: "phone", // phone or email
    phoneNumber: "",
    email: "",
    otpSent: false,
    otpVerified: false,

    // Step 2: KYC
    fullName: "",
    dateOfBirth: "",
    address: "",
    bvn: "",
    idType: "",
    idNumber: "",
    idFrontFile: null,
    idBackFile: null,
    selfieFile: null,

    // Step 3: Product & Amount
    productId: "",
    amount: 200000,
    term: 6,

    // Step 4 & 5: Agreements
    acceptOffer: false,
    agreeToTerms: false,
  })

  // Load draft from localStorage
  useEffect(() => {
    const draft = localStorage.getItem("motionYieldDraft")
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft)
        setFormData((prev) => ({ ...prev, ...parsedDraft }))
      } catch (e) {
        console.error("Failed to load draft:", e)
      }
    }
  }, [])

  // Save draft to localStorage
  useEffect(() => {
    localStorage.setItem("motionYieldDraft", JSON.stringify(formData))
  }, [formData])

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = async () => {
    if (currentStep < steps.length) {
      trackApplicationStep(`step_${currentStep}_completed`)
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSendOtp = async () => {
    setIsLoading(true)
    setError("")
    try {
      const contact = formData.contactMethod === "phone" ? formData.phoneNumber : formData.email
      const response = await sendOtp(contact)
      if (response.success) {
        updateFormData("otpSent", true)
        setSuccess("OTP sent successfully!")
      }
    } catch (err) {
      setError("Failed to send OTP. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmitKyc = async () => {
    setIsLoading(true)
    setError("")
    try {
      const kycData = {
        fullName: formData.fullName,
        dateOfBirth: formData.dateOfBirth,
        address: formData.address,
        bvn: formData.bvn,
        idType: formData.idType,
        idNumber: formData.idNumber,
        phoneNumber: formData.phoneNumber,
        email: formData.email,
      }
      const response = await submitKyc(kycData)
      if (response.success) {
        setAppId(response.appId)
        nextStep()
      }
    } catch (err) {
      setError("KYC submission failed. Please check your information.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGetOffer = async () => {
    setIsLoading(true)
    setError("")
    try {
      const offerData = await getOffer(appId || `APP${Date.now()}`)
      setOffer(offerData)
      nextStep()
    } catch (err) {
      setError("Failed to generate offer. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleAcceptOffer = async () => {
    setIsLoading(true)
    setError("")
    try {
      const response = await acceptOffer(appId)
      if (response.success) {
        localStorage.removeItem("motionYieldDraft")
        // Redirect to success page or borrower portal
        window.location.href = "/app"
      }
    } catch (err) {
      setError("Failed to accept offer. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const progress = (currentStep / steps.length) * 100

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
            <Badge variant="secondary" className="hidden sm:flex">
              <Shield className="w-3 h-3 mr-1" />
              Secure Application
            </Badge>
            <Badge variant="outline" className="hidden sm:flex">
              <Clock className="w-3 h-3 mr-1" />
              Save & Resume Anytime
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-balance">Loan Application</h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {steps.length}
            </span>
          </div>
          <Progress value={progress} className="mb-4" />
          <div className="flex justify-between text-sm">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex-1 text-center ${step.id <= currentStep ? "text-[var(--brand-red)]" : "text-muted-foreground"}`}
              >
                <div className="font-medium">{step.title}</div>
                <div className="text-xs">{step.description}</div>
              </div>
            ))}
          </div>
        </div>

        {error && <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">{error}</div>}

        {success && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">{success}</div>
        )}

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>{steps[currentStep - 1].title}</CardTitle>
            <CardDescription>{steps[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Account */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <Tabs value={formData.contactMethod} onValueChange={(value) => updateFormData("contactMethod", value)}>
                  <TabsList className="grid grid-cols-2 w-full">
                    <TabsTrigger value="phone" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone
                    </TabsTrigger>
                    <TabsTrigger value="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="phone" className="mt-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="phoneNumber">Phone Number</Label>
                        <Input
                          id="phoneNumber"
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={(e) => updateFormData("phoneNumber", e.target.value)}
                          placeholder="e.g. 0803 123 4567"
                        />
                      </div>
                      {!formData.otpSent ? (
                        <Button
                          onClick={handleSendOtp}
                          disabled={!formData.phoneNumber || isLoading}
                          className="w-full"
                          style={{ backgroundColor: "var(--brand-red)" }}
                        >
                          {isLoading ? "Sending..." : "Send OTP"}
                        </Button>
                      ) : (
                        <div className="space-y-2">
                          <Label>Enter OTP sent to {formData.phoneNumber}</Label>
                          <Input placeholder="Enter 6-digit OTP" />
                          <Button
                            onClick={() => updateFormData("otpVerified", true)}
                            className="w-full"
                            style={{ backgroundColor: "var(--brand-red)" }}
                          >
                            Verify OTP
                          </Button>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="email" className="mt-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateFormData("email", e.target.value)}
                          placeholder="you@example.com"
                        />
                      </div>
                      <Button
                        onClick={() => updateFormData("otpVerified", true)}
                        disabled={!formData.email}
                        className="w-full"
                        style={{ backgroundColor: "var(--brand-red)" }}
                      >
                        Continue
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="text-sm text-muted-foreground p-4 bg-blue-50 rounded-lg">
                  <Shield className="w-4 h-4 inline mr-2" />
                  We never ask for OTPs by phone. Your information is secure and encrypted.
                </div>
              </div>
            )}

            {/* Step 2: KYC */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => updateFormData("fullName", e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => updateFormData("address", e.target.value)}
                    placeholder="Enter your full address"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bvn">Bank Verification Number (BVN)</Label>
                    <Input
                      id="bvn"
                      value={formData.bvn}
                      onChange={(e) => updateFormData("bvn", e.target.value)}
                      placeholder="Enter your BVN"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="idType">ID Type</Label>
                    <Select value={formData.idType} onValueChange={(value) => updateFormData("idType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select ID type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nin">National ID (NIN)</SelectItem>
                        <SelectItem value="drivers-license">Driver's License</SelectItem>
                        <SelectItem value="passport">International Passport</SelectItem>
                        <SelectItem value="voters-card">Voter's Card</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="idNumber">ID Number</Label>
                  <Input
                    id="idNumber"
                    value={formData.idNumber}
                    onChange={(e) => updateFormData("idNumber", e.target.value)}
                    placeholder="Enter your ID number"
                  />
                </div>

                {/* File Uploads */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Document Uploads</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>ID Front</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Upload front of ID</p>
                        <Input type="file" accept="image/*" className="mt-2" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>ID Back</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Upload back of ID</p>
                        <Input type="file" accept="image/*" className="mt-2" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Selfie</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Upload selfie</p>
                        <Input type="file" accept="image/*" className="mt-2" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-muted-foreground p-4 bg-yellow-50 rounded-lg">
                  <Shield className="w-4 h-4 inline mr-2" />
                  Your documents are encrypted and stored securely. We comply with data protection regulations.
                </div>
              </div>
            )}

            {/* Step 3: Product & Amount */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label>Select Loan Product</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {products.map((product) => (
                      <Card
                        key={product.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          formData.productId === product.id
                            ? "ring-2 ring-[var(--brand-red)] bg-red-50/50"
                            : "hover:bg-muted/50"
                        }`}
                        onClick={() => updateFormData("productId", product.id)}
                      >
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg" style={{ color: "var(--brand-red)" }}>
                            {product.name}
                          </CardTitle>
                          <Badge variant="secondary" className="w-fit">
                            {formatCurrency(product.maxAmount)} • {product.tenor}
                          </Badge>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-sm text-muted-foreground text-pretty">{product.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {formData.productId && (
                  <div className="space-y-6 pt-6 border-t">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Loan Amount: {formatCurrency(formData.amount)}</Label>
                        <Slider
                          value={[formData.amount]}
                          min={50000}
                          max={products.find((p) => p.id === formData.productId)?.maxAmount || 2000000}
                          step={50000}
                          onValueChange={(value) => updateFormData("amount", value[0])}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>₦50,000</span>
                          <span>
                            {formatCurrency(products.find((p) => p.id === formData.productId)?.maxAmount || 2000000)}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Term (months): {formData.term}</Label>
                        <Slider
                          value={[formData.term]}
                          min={1}
                          max={12}
                          step={1}
                          onValueChange={(value) => updateFormData("term", value[0])}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>1 month</span>
                          <span>12 months</span>
                        </div>
                      </div>
                    </div>

                    <Card className="bg-slate-50">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-muted-foreground">Estimated Monthly Payment</p>
                            <p className="text-2xl font-bold">
                              {formatCurrency(Math.round((formData.amount * 1.24) / formData.term))}
                            </p>
                          </div>
                          <Badge variant="outline">24% APR (estimated)</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Review Offer */}
            {currentStep === 4 && offer && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Loan Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Principal:</span>
                        <span className="font-semibold">{formatCurrency(offer.principal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">APR:</span>
                        <span>{offer.apr}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Payment:</span>
                        <span className="font-semibold">{formatCurrency(offer.monthlyPayment)}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="text-muted-foreground">Total Payable:</span>
                        <span className="font-bold text-lg">{formatCurrency(offer.totalPayable)}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Fees</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Processing Fee:</span>
                        <span>{formatCurrency(offer.fees.processing)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Insurance:</span>
                        <span>{formatCurrency(offer.fees.insurance)}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Repayment Schedule Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {offer.schedule.slice(0, 3).map((payment, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>
                            Payment {index + 1} - {payment.dueDate}
                          </span>
                          <span>{formatCurrency(payment.amount)}</span>
                        </div>
                      ))}
                      {offer.schedule.length > 3 && (
                        <p className="text-sm text-muted-foreground">
                          ... and {offer.schedule.length - 3} more payments
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="acceptOffer"
                    checked={formData.acceptOffer}
                    onCheckedChange={(checked) => updateFormData("acceptOffer", checked)}
                  />
                  <Label htmlFor="acceptOffer" className="text-sm">
                    I have reviewed and accept this loan offer with the terms shown above
                  </Label>
                </div>
              </div>
            )}

            {/* Step 5: E-sign */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Promissory Note</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 overflow-y-auto border rounded-lg p-4 text-sm bg-gray-50">
                      <h3 className="font-bold mb-4">PROMISSORY NOTE</h3>
                      <p className="mb-4">
                        I, {formData.fullName}, promise to pay Motion Yield Limited (RC 1203033) the principal sum of{" "}
                        {formatCurrency(offer?.principal || 0)}
                        plus interest and fees as outlined in this agreement.
                      </p>
                      <p className="mb-4">
                        <strong>Terms:</strong>
                        <br />- Principal Amount: {formatCurrency(offer?.principal || 0)}
                        <br />- Annual Percentage Rate (APR): {offer?.apr || 0}%<br />- Monthly Payment:{" "}
                        {formatCurrency(offer?.monthlyPayment || 0)}
                        <br />- Total Amount Payable: {formatCurrency(offer?.totalPayable || 0)}
                      </p>
                      <p className="mb-4">
                        I understand that failure to make payments as agreed may result in additional fees, collection
                        activities, and negative impact on my credit score.
                      </p>
                      <p className="mb-4">
                        This note is governed by the laws of Nigeria and any disputes will be resolved in Nigerian
                        courts.
                      </p>
                      <p>By signing below, I acknowledge that I have read, understood, and agree to all terms.</p>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => updateFormData("agreeToTerms", checked)}
                  />
                  <Label htmlFor="agreeToTerms" className="text-sm">
                    I agree to the terms of this promissory note and authorize electronic signature
                  </Label>
                </div>

                {formData.agreeToTerms && (
                  <Button
                    onClick={handleAcceptOffer}
                    disabled={isLoading}
                    className="w-full"
                    style={{ backgroundColor: "var(--brand-red)" }}
                  >
                    {isLoading ? "Processing..." : "Accept & E-Sign"}
                  </Button>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex items-center gap-2 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>

              {currentStep < steps.length && (
                <>
                  {currentStep === 1 && (
                    <Button
                      onClick={nextStep}
                      disabled={!formData.otpVerified}
                      className="flex items-center gap-2"
                      style={{ backgroundColor: "var(--brand-red)" }}
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}

                  {currentStep === 2 && (
                    <Button
                      onClick={handleSubmitKyc}
                      disabled={!formData.fullName || !formData.bvn || isLoading}
                      className="flex items-center gap-2"
                      style={{ backgroundColor: "var(--brand-red)" }}
                    >
                      {isLoading ? "Submitting..." : "Submit KYC"}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}

                  {currentStep === 3 && (
                    <Button
                      onClick={handleGetOffer}
                      disabled={!formData.productId || isLoading}
                      className="flex items-center gap-2"
                      style={{ backgroundColor: "var(--brand-red)" }}
                    >
                      {isLoading ? "Generating..." : "Get Offer"}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}

                  {currentStep === 4 && (
                    <Button
                      onClick={nextStep}
                      disabled={!formData.acceptOffer}
                      className="flex items-center gap-2"
                      style={{ backgroundColor: "var(--brand-red)" }}
                    >
                      Proceed to E-Sign
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
