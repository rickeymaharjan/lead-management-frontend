import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/lib/api-client"
import { leadKeys } from "./lead-keys"
import {
  LeadDropdown,
  LeadResponse,
  LeadDetailResponse,
  UpdateLeadInput,
  UpdateInteractionInput,
  LeadWithInteractionsReponse,
} from "../types/lead-types"

import { dashboardKeys } from "@/features/dashboard/queries/dashboard-keys"

import { CreateLeadInput, CreateInteractionInput } from "../types/lead-schemas"

export const useLeads = () => {
  return useQuery({
    queryKey: leadKeys.lists(),
    queryFn: async () => {
      const response = await api.get<LeadResponse[]>("/leads")
      return response.data
    },
  })
}

export const useLeadById = (id: string) => {
  return useQuery({
    queryKey: leadKeys.detail(id),
    queryFn: async () => {
      const response = await api.get<LeadDetailResponse>(`/leads/${id}`)
      return response.data
    },
    enabled: !!id,
  })
}

export const useAddLead = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateLeadInput) =>
      api.post<LeadResponse>("/leads", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.stats.all(),
      })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.tableData.resource("leads"),
      })
    },
  })
}

export const useUpdateLead = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: UpdateLeadInput) =>
      api.patch<LeadResponse>(`/leads/${id}`, data),
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({ queryKey: leadKeys.detail(data.id) })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.tableData.resource("leads"),
      })
    },
  })
}

export const useDeleteLead = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => api.delete<LeadResponse>(`/leads/${id}`),
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.tableData.resource("leads"),
      })
    },
  })
}

export const useLeadWithInteraction = (id: string) => {
  return useQuery({
    queryKey: leadKeys.interaction(id),
    queryFn: async () => {
      const response = await api.get<LeadWithInteractionsReponse>(
        `/leads/followup/${id}`
      )
      return response.data
    },
    enabled: !!id,
  })
}

export const useAddInteraction = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateInteractionInput) =>
      api.post(`/leads/followup`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({ queryKey: leadKeys.interactions() })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.recentInteractions.all(),
      })
    },
  })
}

export const useUpdateInteraction = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: UpdateInteractionInput) =>
      api.patch(`/leads/followup/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({ queryKey: leadKeys.interactions() })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.recentInteractions.all(),
      })
    },
  })
}

export const useCloseLead = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: any) =>
      api.patch(`/leads/closed/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({ queryKey: leadKeys.interactions() })
      queryClient.invalidateQueries({
        queryKey: dashboardKeys.tableData.resource("leads"),
      })
    },
  })
}

export const useInteractionMediums = () => {
  return useQuery({
    queryKey: leadKeys.mediums(),
    queryFn: async () => {
      const response = await api.get<LeadDropdown[]>(
        "/status/interactionmedium"
      )
      return response.data
    },
  })
}

export const useLeadPriorities = () => {
  return useQuery({
    queryKey: leadKeys.priority(),
    queryFn: async () => {
      const response = await api.get<LeadDropdown[]>("/status/priority")
      return response.data
    },
  })
}

export const useLeadSources = () => {
  return useQuery({
    queryKey: leadKeys.source(),
    queryFn: async () => {
      const response = await api.get<LeadDropdown[]>("/status/leadsource")
      return response.data
    },
  })
}

export const useLeadStatus = () => {
  return useQuery({
    queryKey: leadKeys.status(),
    queryFn: async () => {
      const response = await api.get<LeadDropdown[]>("/status/leadstatus")
      return response.data
    },
  })
}

export const useInteractionLeadStatus = () => {
  return useQuery({
    queryKey: leadKeys.interactionStatus(),
    queryFn: async () => {
      const response = await api.get<LeadDropdown[]>(
        "/status/interactionstatus"
      )
      return response.data
    },
  })
}

export const useClosingLeadStatus = () => {
  return useQuery({
    queryKey: leadKeys.closingStatus(),
    queryFn: async () => {
      const response = await api.get<LeadDropdown[]>("/status/closingstatus")
      return response.data
    },
  })
}
