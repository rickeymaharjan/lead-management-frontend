import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  ClientDetailResponse,
  ClientResponse,
  UpdateClientInput,
} from "../types/client-types"
import { CreateClientInput } from "../types/client-schemas"
import { api } from "@/lib/api-client"

import { clientKeys } from "./client-keys"
import { dashboardKeys } from "@/features/dashboard/queries/dashboard-keys"

export const useClients = () => {
  return useQuery({
    queryKey: clientKeys.lists(),
    queryFn: async () => {
      const res = await api.get<ClientResponse[]>("/clients/me")
      return res.data
    },
  })
}

export const useClientById = (id: string) => {
  return useQuery({
    queryKey: clientKeys.detail(id),
    queryFn: async () => {
      const res = await api.get<ClientDetailResponse>(`/clients/contact/${id}`)
      return res.data
    },
    enabled: !!id,
  })
}

export const useAddClient = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (client: CreateClientInput) =>
      api.post<ClientResponse>("/clients", client),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.tableData.resource("clients"),
      })
      queryClient.invalidateQueries({ queryKey: clientKeys.lists() })
    },
  })
}

export const useUpdateClient = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: UpdateClientInput) =>
      api.patch<ClientResponse>(`/clients/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: clientKeys.lists() })
    },
  })
}

export const useDeleteClient = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => api.delete(`/clients/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: clientKeys.lists() })
    },
  })
}
