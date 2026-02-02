import { MutationCache } from "@tanstack/query-core"
import { QueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { ApiErrorResponse, ApiResponse } from "@/types/api-types"

export const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onSuccess: (data) => {
      const response = data as ApiResponse<unknown>
      if (response?.message) {
        toast.success(response.message)
      }
    },

    onError: (error: any) => {
      const apiError = error as ApiErrorResponse
      toast.error(apiError?.message || "Something went wrong")
    },
  }),

  defaultOptions: {
    queries: {
      retry: 0,
      refetchOnWindowFocus: false,
      staleTime: 60 * 5000,
    },
  },
})
