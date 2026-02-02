"use client"

import { useAuthStore } from "@/store/auth-store"
import { Permission } from "@/config/permissions"

interface UsePermissionOptions {
  permissions?: Permission | Permission[]
  mode?: "all" | "any"
}

export function usePermission(options: UsePermissionOptions = {}) {
  const { permissions = [], mode = "all" } = options

  const { isAuthenticated, hasAllPermissions, hasAnyPermission } =
    useAuthStore()

  const permissionsArray = Array.isArray(permissions)
    ? permissions
    : permissions
    ? [permissions]
    : []

  const hasAccess =
    isAuthenticated &&
    (permissionsArray.length === 0 ||
      (mode === "all"
        ? hasAllPermissions(permissionsArray)
        : hasAnyPermission(permissionsArray)))

  return {
    hasAccess,
    isAuthenticated,
  }
}
