import { api } from "@/lib/api-client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { LoginInput } from "../types/auth-schemas"
import { AuthResponse } from "../types/auth-types"
import { authStore } from "@/store/auth-store"
import { PasswordInput } from "../types/auth-schemas"

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginInput) =>
      api.post<AuthResponse>("/auth/login", data),
    onSuccess: (data) => {
      authStore.getState().setAuth(data.data)
    },
  })
}

export const useLogout = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.post("/auth/logout"),
    onSuccess: () => {
      authStore.getState().logout()
      queryClient.clear()
    },
  })
}

export const useRefreshAuth = () => {
  return useMutation({
    mutationFn: () => api.get<AuthResponse>("/auth/me"),
    onSuccess: (data) => {
      authStore.getState().setAuth(data.data)
    },
  })
}

export const useResetPassword = () => {
  return useMutation({
    mutationFn: (data: { email: string }) =>
      api.post("/auth/request/resetpassword", data),
  })
}

export const useResetPasswordConfirm = () => {
  return useMutation({
    mutationFn: (data: PasswordInput) => api.post("/auth/resetpassword", data),
  })
}
