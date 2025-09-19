"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Check,
  Zap,
  Shield,
  Smartphone,
  Sparkles,
  ArrowRight,
  Wallet,
  Calendar,
  Clock,
  User,
  Gift,
  Crown,
  Flame,
} from "lucide-react"
import { products, formatCurrency } from "@/lib/products"

const LOGO_SRC = "/logo.png"

export default function MotionYieldLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <TrustBar />
      <Highlights />
      <ProductsSection />
      <HowItWorks />
      <CalculatorSection />
      <ApplyCTA />
      <FAQ />
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-background/80 border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={LOGO_SRC || "/placeholder.svg"}
            alt="Motion Yield Limited logo"
            className="h-8 w-8 rounded-xl object-cover shadow-red"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextElementSibling?.classList.remove("hidden")
            }}
          />
          <div className="hidden h-8 w-8 rounded-xl gradient-red text-white flex items-center justify-center text-sm font-bold shadow-red">
            MY
          </div>
          <a href="/" className="font-semibold tracking-tight">
            Motion Yield Limited
          </a>
          <span className="ml-2 text-xs text-muted-foreground hidden sm:inline">RC 1203033</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#products" className="hover:text-primary transition-colors">
            Products
          </a>
          <a href="#how" className="hover:text-primary transition-colors">
            How it works
          </a>
          <a href="#calculator" className="hover:text-primary transition-colors">
            Calculator
          </a>
          <a href="#faq" className="hover:text-primary transition-colors">
            FAQ
          </a>
          <a href="/contact" className="hover:text-primary transition-colors">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button className="rounded-2xl gradient-red hover-lift shadow-red" asChild>
            <a href="/apply" className="flex items-center gap-1">
              Apply Now <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-red-subtle opacity-30" />
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div className="animate-fade-in">
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-balance"
          >
            Quick, transparent loans.
            <span className="block text-muted-foreground">On web and mobile—no stress.</span>
          </motion.h1>
          <p className="mt-5 text-muted-foreground max-w-prose text-pretty">
            Apply in minutes, get a fast decision, and track everything in one place. Clear rates, clear timelines, and
            support when you need it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" className="rounded-2xl gradient-red hover-lift shadow-red animate-slide-up" asChild>
              <a href="/apply" className="flex items-center gap-2">
                Apply Now <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-2xl bg-transparent hover:bg-muted hover-lift"
              asChild
            >
              <a href="#calculator">Estimate Payment</a>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-3 text-muted-foreground text-sm">
            <Shield className="h-4 w-4 text-primary" /> Bank‑grade security
            <Sparkles className="h-4 w-4 text-secondary" /> No hidden fees
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative animate-slide-up"
        >
          <Card className="shadow-red-lg rounded-2xl border-0 bg-card/80 backdrop-blur hover-lift">
            <CardHeader>
              <CardTitle className="text-foreground">Get a quick estimate</CardTitle>
            </CardHeader>
            <CardContent>
              <MiniCalculator />
            </CardContent>
          </Card>
          <div className="absolute -z-10 -right-16 -bottom-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  )
}

function TrustBar() {
  return (
    <section className="py-6 border-y border-border bg-card/50 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 hover:text-primary transition-colors">
          <Shield className="h-4 w-4 text-primary" /> KYC & fraud checks
        </div>
        <div className="flex items-center gap-2 hover:text-primary transition-colors">
          <Zap className="h-4 w-4 text-secondary" /> Fast decisions
        </div>
        <div className="flex items-center gap-2 hover:text-primary transition-colors">
          <Wallet className="h-4 w-4 text-primary" /> Flexible repayments
        </div>
        <div className="flex items-center gap-2 hover:text-primary transition-colors">
          <Smartphone className="h-4 w-4 text-secondary" /> Web & Mobile apps
        </div>
      </div>
    </section>
  )
}

function Highlights() {
  const items = [
    {
      title: "Apply in minutes",
      desc: "Simple form, clear requirements, save & resume anytime.",
      icon: <Sparkles className="h-5 w-5" />,
    },
    {
      title: "Transparent pricing",
      desc: "APR and total cost shown upfront before you accept.",
      icon: <Shield className="h-5 w-5" />,
    },
    {
      title: "Instant status",
      desc: "Track your application and payouts in real time.",
      icon: <Zap className="h-5 w-5" />,
    },
  ]
  return (
    <section id="features" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <Card
              key={i}
              className="rounded-2xl hover-lift shadow-red border-0 bg-card animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="p-2 rounded-xl gradient-red-subtle text-primary">{it.icon}</div>
                <CardTitle className="text-lg text-foreground">{it.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{it.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { label: "1. Apply", details: "Verify phone/email, submit KYC, and share your basic info." },
    { label: "2. Review", details: "We assess affordability & risk—no hidden steps, no surprises." },
    { label: "3. Accept & fund", details: "Review terms, e‑sign, and get disbursed to your bank or wallet." },
  ]
  return (
    <section id="how" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-balance">How it works</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <Card key={i} className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg">{s.label}</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">{s.details}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function MiniCalculator() {
  const [amount, setAmount] = useState(200000)
  const [months, setMonths] = useState(6)
  const [apr, setApr] = useState(36)

  const monthly = useMemo(() => {
    const r = apr / 100 / 12
    if (r === 0) return amount / months
    const p = amount
    return (p * r) / (1 - Math.pow(1 + r, -months))
  }, [amount, months, apr])

  return (
    <div className="space-y-6">
      <div>
        <Label className="text-sm text-foreground">Amount</Label>
        <div className="flex items-center gap-3 mt-2">
          <Slider value={[amount]} min={50000} max={2000000} step={50000} onValueChange={(v) => setAmount(v[0])} />
          <Input value={amount} onChange={(e) => setAmount(Number(e.target.value || 0))} className="w-36" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm text-foreground">Term (months)</Label>
          <Input value={months} onChange={(e) => setMonths(Number(e.target.value || 0))} />
        </div>
        <div>
          <Label className="text-sm text-foreground">APR (%)</Label>
          <Input value={apr} onChange={(e) => setApr(Number(e.target.value || 0))} />
        </div>
      </div>
      <div className="p-4 rounded-xl gradient-red-subtle flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">Estimated monthly</div>
          <div className="text-2xl font-semibold text-foreground">{formatCurrency(Math.round(monthly))}</div>
        </div>
        <Button asChild className="rounded-2xl gradient-red hover-lift shadow-red">
          <a href="/apply">Proceed to Apply</a>
        </Button>
      </div>
    </div>
  )
}

function CalculatorSection() {
  return (
    <section id="calculator" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-balance">Loan calculator</h2>
            <p className="mt-2 text-muted-foreground max-w-prose text-pretty">
              Adjust the amount, term and APR to preview an estimated monthly payment. Exact terms will be displayed
              before you accept any offer.
            </p>
            <div className="mt-6">
              <Card className="rounded-2xl">
                <CardContent className="p-6">
                  <MiniCalculator />
                </CardContent>
              </Card>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Why people choose Motion Yield</h3>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" /> Transparent pricing and clear schedules
              </li>
              <li className="flex gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" /> Apply on web or mobile, resume anytime
              </li>
              <li className="flex gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" /> Secure KYC & data protection
              </li>
              <li className="flex gap-2">
                <Check className="h-5 w-5 shrink-0 text-primary" /> Helpful support when plans change
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductsSection() {
  const productIcons = {
    payday: <Calendar className="h-5 w-5" />,
    quickcash: <Clock className="h-5 w-5" />,
    iflex: <User className="h-5 w-5" />,
    imotion: <Gift className="h-5 w-5" />,
    gmotion: <Crown className="h-5 w-5" />,
    gblaze: <Flame className="h-5 w-5" />,
  }

  return (
    <section id="products" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-balance">Our Services</h2>
        <p className="text-muted-foreground mt-2 max-w-prose text-pretty">
          Pick the product that fits your need. You can start the same application and select a product after KYC—no
          duplicate forms.
        </p>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="rounded-2xl">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-100">
                  {productIcons[product.id as keyof typeof productIcons]}
                </div>
                <CardTitle className="text-lg tracking-wide">{product.name.toUpperCase()}</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">
                <p className="text-pretty">{product.desc}</p>
                <div className="mt-2 text-sm text-slate-500">
                  Up to {formatCurrency(product.maxAmount)} • {product.tenor}
                </div>
                <div className="mt-4">
                  <Button asChild className="rounded-2xl" style={{ backgroundColor: "var(--brand-red)" }}>
                    <a href="/apply">Apply</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function ApplyCTA() {
  return (
    <section id="apply" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <Card className="rounded-2xl">
          <CardContent className="p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-balance">Ready to get started?</h3>
              <p className="mt-2 text-muted-foreground text-pretty">
                Create your account, complete KYC, and submit your application in a few simple steps.
              </p>
            </div>
            <Tabs defaultValue="phone" className="w-full">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="phone">Phone</TabsTrigger>
                <TabsTrigger value="email">Email</TabsTrigger>
              </TabsList>
              <TabsContent value="phone" className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="e.g. 0803 123 4567" />
                  </div>
                  <div className="flex items-end">
                    <Button asChild className="w-full rounded-2xl" style={{ backgroundColor: "var(--brand-red)" }}>
                      <a href="/apply">Start</a>
                    </Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="email" className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <Label>Email</Label>
                    <Input placeholder="you@example.com" />
                  </div>
                  <div className="flex items-end">
                    <Button asChild className="w-full rounded-2xl" style={{ backgroundColor: "var(--brand-red)" }}>
                      <a href="/apply">Continue</a>
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function FAQ() {
  const faqs = [
    {
      q: "Am I eligible?",
      a: "Eligibility depends on identity verification, income stability, and affordability checks. You'll see the decision and reasons clearly.",
    },
    {
      q: "How fast is funding?",
      a: "Once you accept an offer and e‑sign, we initiate disbursement. Settlement times depend on the payment rails used.",
    },
    {
      q: "Will checking my eligibility affect my credit?",
      a: "We may perform soft checks first. If a hard check is required, we'll ask for consent and show disclosures.",
    },
    {
      q: "How do repayments work?",
      a: "Set up autopay from your bank card or account. You can also make extra payments anytime.",
    },
  ]
  return (
    <section id="faq" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-balance">FAQs</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {faqs.map((f, i) => (
            <Card key={i} className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">{f.q}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-pretty">{f.a}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="pt-10 pb-16 bg-slate-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <img
            src={LOGO_SRC || "/placeholder.svg"}
            alt="Motion Yield Limited logo"
            className="h-8 w-8 rounded-xl object-cover shadow-sm bg-white"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextElementSibling?.classList.remove("hidden")
            }}
          />
          <div className="hidden h-8 w-8 rounded-xl bg-[var(--brand-red)] text-white flex items-center justify-center text-sm font-bold">
            MY
          </div>
          <p className="mt-3 text-slate-300 text-sm">
            Motion Yield Limited (RC 1203033) - Responsible, transparent lending for everyday needs.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-2 text-foreground">Company</div>
          <ul className="space-y-1 text-slate-300 text-sm">
            <li>
              <a href="/about" className="hover:underline text-primary">
                About
              </a>
            </li>
            <li>
              <a href="/careers" className="hover:underline text-primary">
                Careers
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline text-primary">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2 text-foreground">Legal</div>
          <ul className="space-y-1 text-slate-300 text-sm">
            <li>
              <a href="/terms" className="hover:underline text-primary">
                Terms
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:underline text-primary">
                Privacy
              </a>
            </li>
            <li>
              <a href="/disclosures" className="hover:underline text-primary">
                Disclosures
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2 text-foreground">Get the app</div>
          <p className="text-slate-300 text-sm">iOS & Android coming soon. Use the web app today.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-10 text-xs text-slate-400">
        Motion Yield Limited (RC 1203033). APR ranges and eligibility depend on your state/region and underwriting.
      </div>
    </footer>
  )
}
