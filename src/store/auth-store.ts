import { create } from "zustand"
import { persist } from "zustand/middleware"
import { AuthResponse } from "@/features/auth/types/auth-types"
import { Permission } from "@/config/permissions"

interface User {
  id: string
  email: string
  name: string
  company: string
  roles: string[]
}

interface AuthState {
  user: User | null
  permissions: Permission[]
  isAuthenticated: boolean
  isManager: boolean
  isHydrated: boolean

  hasPermission: (permission: Permission) => boolean
  hasAllPermissions: (permissions: Permission[]) => boolean
  hasAnyPermission: (permissions: Permission[]) => boolean

  setAuth: (data: AuthResponse) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      permissions: [],
      isVerified: false,
      isAuthenticated: false,
      isManager: false,
      isHydrated: false,

      hasPermission: (permission) => get().permissions.includes(permission),

      hasAllPermissions: (permissions) =>
        permissions.every((p) => get().permissions.includes(p)),

      hasAnyPermission: (permissions) =>
        permissions.some((p) => get().permissions.includes(p)),

      setAuth: (data) => {
        const isManager = data.user.roles.some((role) =>
          ["manager", "developer", "admin"].includes(role.toLowerCase())
        )

        set({
          user: data.user,
          permissions: data.permissions as Permission[],
          isAuthenticated: true,
          isManager,
        })
      },

      logout: () =>
        set({
          user: null,
          permissions: [],
          isAuthenticated: false,
          isManager: false,
        }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        permissions: state.permissions,
        isAuthenticated: state.isAuthenticated,
        isManager: state.isManager,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isHydrated = true
        }
      },
    }
  )
)

export const authStore = useAuthStore
