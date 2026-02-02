import axios, { AxiosError, AxiosRequestConfig } from "axios"
import { authStore } from "@/store/auth-store"
import { ApiResponse, ApiErrorResponse } from "@/types/api-types"

const isDev = process.env.NODE_ENV === "development"

// const API_BASE_URL = isDev
//   ? "/api"
//   : process.env.NEXT_PUBLIC_API_URL || "http://localhost:5002"

export const API_BASE_URL = "/api"

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

// Axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
})

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error: AxiosError<ApiErrorResponse>) => {
    // Handle auth expiration globally
    if (error.response?.status === 401) {
      authStore.getState().logout()

      if (
        typeof window !== "undefined" &&
        window.location.pathname !== "/login"
      ) {
        window.location.href = "/login"
      }
    }

    // Normalize error shape for React Query
    const isTimeout =
      error.code === "ECONNABORTED" ||
      error.message?.toLowerCase().includes("timeout")

    const apiError: ApiErrorResponse = {
      success: false,
      message: isTimeout
        ? "Request timeout. Please try again."
        : error.response?.data?.message || error.message || "Network error",
      errors: error.response?.data?.errors,
    }

    return Promise.reject(apiError)
  }
)

// Helper to unwrap API responses
const unwrap = <T>(response: ApiResponse<T>): ApiResponse<T> => {
  if (!response.success) {
    throw response
  }
  return response
}

// API client methods
export const api = {
  get: async <T>(url: string, config?: AxiosRequestConfig) => {
    const { data } = await axiosInstance.get<ApiResponse<T>>(url, config)
    return unwrap(data)
  },

  post: async <T, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ) => {
    const { data } = await axiosInstance.post<ApiResponse<T>>(url, body, config)
    return unwrap(data)
  },

  put: async <T, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ) => {
    const { data } = await axiosInstance.put<ApiResponse<T>>(url, body, config)
    return unwrap(data)
  },

  patch: async <T, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ) => {
    const { data } = await axiosInstance.patch<ApiResponse<T>>(
      url,
      body,
      config
    )
    return unwrap(data)
  },

  delete: async <T>(url: string, config?: AxiosRequestConfig) => {
    const { data } = await axiosInstance.delete<ApiResponse<T>>(url, config)
    return unwrap(data)
  },
}
