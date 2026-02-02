"use client"

import React, { ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/auth-store"
import type { Permission } from "@/config/permissions"
import { DefaultFallback } from "./default-fallback"
import { DefaultLoading } from "./default-loading"

export interface WithProtectionOptions {
  permissions?: Permission | Permission[]
  mode?: "all" | "any"
  redirectTo?: string
  loadingComponent?: ReactNode
  fallbackComponent?: ReactNode
  showLoading?: boolean
}

export function withProtection<P extends object>(
  Component: React.ComponentType<P>,
  options: WithProtectionOptions = {}
) {
  return function ProtectedComponent(props: P) {
    const {
      permissions = [],
      mode = "all",
      redirectTo,
      loadingComponent,
      fallbackComponent,
      showLoading = true,
    } = options

    const router = useRouter()

    // Directly subscribe to store
    const {
      isAuthenticated,
      permissions: userPermissions,
      isHydrated,
    } = useAuthStore()

    // Normalize required permissions
    const permissionsArray = Array.isArray(permissions)
      ? permissions
      : permissions
      ? [permissions]
      : []

    // Loading state
    if (!isHydrated) {
      return showLoading ? loadingComponent ?? <DefaultLoading /> : null
    }

    // Check access
    let hasAccess = false
    if (!isAuthenticated) {
      hasAccess = false
    } else if (permissionsArray.length === 0) {
      hasAccess = true
    } else if (mode === "all") {
      hasAccess = permissionsArray.every((p) => userPermissions.includes(p))
    } else {
      hasAccess = permissionsArray.some((p) => userPermissions.includes(p))
    }

    // Redirect if no access
    if (!hasAccess && redirectTo) {
      router.push(redirectTo)
      return null
    }

    // Render component / fallback
    if (hasAccess) return <Component {...props} />
    if (fallbackComponent) return fallbackComponent
    return <DefaultFallback />
  }
}
