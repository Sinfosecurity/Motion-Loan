import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Motion Yield Limited - Quick, Transparent Loans",
  description:
    "Access fast, flexible loans with Motion Yield Limited (RC 1203033). From payday loans to business funding - get approved in minutes. Web and mobile ready.",
  openGraph: {
    title: "Motion Yield Limited - Quick, Transparent Loans",
    description: "Access fast, flexible loans with Motion Yield Limited. Get approved in minutes.",
    type: "website",
    locale: "en_NG",
  },
  manifest: "/manifest.json",
  themeColor: "#D63A2F",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
