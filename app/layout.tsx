import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Vivek Prajapati — DevOps Engineer",
  description:
    "DevOps Engineer specializing in AWS, Docker, Kubernetes, Terraform and CI/CD. Building secure, scalable, automated cloud infrastructure.",
  keywords: [
    "DevOps Engineer",
    "AWS",
    "Kubernetes",
    "Docker",
    "Terraform",
    "CI/CD",
    "Prometheus",
    "Grafana",
    "Vivek Prajapati",
  ],
  authors: [{ name: "Vivek Prajapati" }],
  openGraph: {
    title: "Vivek Prajapati — DevOps Engineer",
    description:
      "Building secure, scalable, automated cloud infrastructure with AWS, Kubernetes, Terraform & CI/CD.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
