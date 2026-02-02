"use client"

import { useEffect } from "react"
import { authStore } from "@/store/auth-store"
import { useRefreshAuth } from "../queries/auth-queries"

export default function AuthBootstrap() {
  const { mutate: refreshAuth } = useRefreshAuth()

  useEffect(() => {
    const { isAuthenticated, isHydrated } = authStore.getState()

    if (isAuthenticated && isHydrated) {
      refreshAuth()
    }
  }, [])

  return null
}
