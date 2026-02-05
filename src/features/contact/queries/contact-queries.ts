import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { contactKeys } from "./contact-keys"
import { clientKeys } from "@/features/client/queries/client-keys"
import { api } from "@/lib/api-client"
import { ContactResponse } from "../types/contact-types"
import { CreateContactInput } from "../types/contact-schemas"
import { UpdateContactInput } from "../types/contact-types"

import { dashboardKeys } from "@/features/dashboard/queries/dashboard-keys"

export const useContacts = () => {
  return useQuery({
    queryKey: contactKeys.lists(),
    queryFn: async () => {
      const response = await api.get<ContactResponse[]>("/contacts")
      return response.data
    },
  })
}

export const useAddContact = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateContactInput) =>
      api.post<ContactResponse>("/contacts", data),
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: clientKeys.detail(data.clientId),
      })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.tableData.resource("contacts"),
      })
    },
  })
}

export const useUpdateContact = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...data }: UpdateContactInput) =>
      api.patch<ContactResponse>(`/contacts/${id}`, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: clientKeys.detail(data.data.clientId),
      })
    },
  })
}

export const useDeleteContact = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => api.delete<null>(`/contacts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() })
    },
  })
}
