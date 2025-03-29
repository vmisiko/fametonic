import type React from "react"
import "./assets/styles/globals.css"
import type { Metadata } from "next"
import { Figtree, Urbanist } from "next/font/google"

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
})

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-urbanist",
})

export const metadata: Metadata = {
  title: "Fametonic - Turn Social Media Into a Profitable Career",
  description:
    "Discover your way to success with Fametonic. Start growing your influence right away with expert-led courses and AI tools.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${figtree.className} ${figtree.variable} ${urbanist.variable}`}>{children}</body>
    </html>
  )
}



