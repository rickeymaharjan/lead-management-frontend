export type ApiMeta = {
  total?: number
  page?: number
  limit?: number
}

export type ApiResponse<T> = {
  success: true
  message?: string
  data: T
  meta?: ApiMeta
}

export type ApiErrorResponse = {
  success: false
  message: string
  errors?: Record<string, string[]>
}
