"use client"

import { LoginForm } from "@/features/auth/components/login-form"
import { useAuthStore } from "@/store/auth-store"
import { useEffect } from "react"

export default function LoginPage() {
  const logout = useAuthStore((state) => state.logout)

  useEffect(() => {
    logout()
  }, [logout])

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  )
}
