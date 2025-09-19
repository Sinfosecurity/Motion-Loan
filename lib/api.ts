// Mock API services for MotionYield lending platform

export interface OtpResponse {
  success: boolean
  message: string
  token?: string
}

export interface KycData {
  fullName: string
  dateOfBirth: string
  address: string
  bvn: string
  idType: string
  idNumber: string
  phoneNumber: string
  email: string
}

export interface ApplicationData extends KycData {
  productId: string
  amount: number
  term: number
}

export interface LoanOffer {
  appId: string
  principal: number
  apr: number
  monthlyPayment: number
  totalPayable: number
  fees: {
    processing: number
    insurance: number
  }
  schedule: PaymentSchedule[]
}

export interface PaymentSchedule {
  dueDate: string
  amount: number
  principal: number
  interest: number
}

// Mock delay helper
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function sendOtp(phoneOrEmail: string): Promise<OtpResponse> {
  await delay(1500)

  return {
    success: true,
    message: `OTP sent to ${phoneOrEmail}`,
    token: `mock_token_${Date.now()}`,
  }
}

export async function submitKyc(payload: KycData): Promise<{ success: boolean; appId: string }> {
  await delay(2000)

  return {
    success: true,
    appId: `APP${Date.now()}`,
  }
}

export async function createApplication(formData: ApplicationData): Promise<{ success: boolean; appId: string }> {
  await delay(1500)

  return {
    success: true,
    appId: `APP${Date.now()}`,
  }
}

export async function getOffer(appId: string): Promise<LoanOffer> {
  await delay(2000)

  // Mock calculation based on typical loan terms
  const principal = 500000 // Mock amount
  const apr = 24 // 24% APR
  const termMonths = 6
  const monthlyRate = apr / 12 / 100
  const monthlyPayment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths))

  return {
    appId,
    principal,
    apr,
    monthlyPayment: Math.round(monthlyPayment),
    totalPayable: Math.round(monthlyPayment * termMonths),
    fees: {
      processing: Math.round(principal * 0.02), // 2% processing fee
      insurance: Math.round(principal * 0.01), // 1% insurance
    },
    schedule: Array.from({ length: termMonths }, (_, i) => ({
      dueDate: new Date(Date.now() + (i + 1) * 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      amount: Math.round(monthlyPayment),
      principal: Math.round(principal / termMonths),
      interest: Math.round(monthlyPayment - principal / termMonths),
    })),
  }
}

export async function acceptOffer(appId: string): Promise<{ success: boolean; status: string }> {
  await delay(2000)

  return {
    success: true,
    status: "funded",
  }
}
