import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "BMS.tech - Web Development, Full-Stack & Digital Marketing Services",
  description:
    "Transform your ideas into powerful digital experiences. Affordable websites, robust backends & data-driven marketing solutions starting at ₹5,000.",
  keywords:
    "web development, full-stack development, digital marketing, website design, backend development, SEO, India",
  authors: [{ name: "BMS.tech" }],
  creator: "BMS.tech",
  publisher: "BMS.tech",
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
    generator: 'v0.app'
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      <div className="flex flex-col items-center space-y-4">
        <div className="animate-pulse">
          <img
            src="/icon.png"
            alt="BMS Tech Loading"
            className="w-16 h-16 animate-spin"
            style={{ animationDuration: "2s" }}
          />
        </div>
        <p className="text-gray-600 font-medium">Loading BMS.tech...</p>
      </div>
    </div>
  )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
