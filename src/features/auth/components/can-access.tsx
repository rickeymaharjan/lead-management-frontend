"use client"

import { ReactNode } from "react"
import { usePermission } from "../hooks/use-permisison"
import { Permission } from "@/config/permissions"

interface CanAccessProps {
  children: ReactNode
  permissions: Permission | Permission[]
  mode?: "all" | "any"
  fallback?: ReactNode
}

export function CanAccess({
  children,
  permissions,
  mode = "all",
  fallback,
}: CanAccessProps) {
  const { hasAccess } = usePermission({ permissions, mode })

  if (!hasAccess) {
    return fallback ? <>{fallback}</> : null
  }

  return <>{children}</>
}
