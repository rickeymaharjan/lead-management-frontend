import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import { QueryProvider } from "@/providers/query-provider"
import AuthBootstrap from "@/features/auth/components/auth-bootstrap"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

import BaseLayout from "@/components/layouts/BaseLayout"

import "./globals.css"
import { Toaster } from "sonner"

export const metadata: Metadata = {
  title: "Lead Flow",
  description: "Lead Management System",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.className}`}>
        <QueryProvider>
          <AuthBootstrap />
          <BaseLayout>{children}</BaseLayout>
          <Toaster position="top-center" />
        </QueryProvider>
      </body>
    </html>
  )
}
