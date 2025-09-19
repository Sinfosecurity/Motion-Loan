export interface LoanProduct {
  id: string
  name: string
  maxAmount: number
  tenor: string
  tenorDays?: string
  tenorMonths?: string
  desc: string
  features?: string[]
}

export const products: LoanProduct[] = [
  {
    id: "payday",
    name: "Pay Day Loan",
    maxAmount: 100000,
    tenorDays: "15–30 days",
    tenor: "15–30 days",
    desc: "For organizations on Remita payroll. Access up to ₦100,000 within 1 hour, no collateral, minimal documentation.",
    features: ["No collateral required", "1 hour approval", "Remita payroll integration"],
  },
  {
    id: "quickcash",
    name: "Quick Cash",
    maxAmount: 2000000,
    tenor: "varies",
    desc: "Full principal disbursed upfront while fees are paid periodically with principal and interest.",
    features: ["Full amount upfront", "Flexible repayment", "Up to ₦2M"],
  },
  {
    id: "iflex",
    name: "I-Flex",
    maxAmount: 500000,
    tenor: "varies",
    desc: "Flexible individual loan. Pay fees upfront; principal and interest repaid periodically.",
    features: ["Individual loan", "Flexible terms", "Upfront fee structure"],
  },
  {
    id: "imotion",
    name: "I-Motion",
    maxAmount: 1000000,
    tenorMonths: "3–9 months",
    tenor: "3–9 months",
    desc: "For Remita payroll organizations. Up to ₦1,000,000 within ~1 hour, low documentation.",
    features: ["Up to ₦1M", "Fast approval", "Low documentation"],
  },
  {
    id: "gmotion",
    name: "G-Motion",
    maxAmount: 2000000,
    tenor: "varies",
    desc: "For groups, associations, cooperatives. Lower rates; members receive full funds while fees are spread over the loan lifespan.",
    features: ["Group loans", "Lower interest rates", "Cooperative friendly"],
  },
  {
    id: "gblaze",
    name: "G-Blaze",
    maxAmount: 2000000,
    tenor: "varies",
    desc: "For clusters/groups who prefer to pay fees upfront and collect the remaining funds in their accounts.",
    features: ["Group clusters", "Upfront fees", "Remaining funds in accounts"],
  },
]

export function getProductById(id: string): LoanProduct | undefined {
  return products.find((product) => product.id === id)
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
