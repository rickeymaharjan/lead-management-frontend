import { useQuery } from "@tanstack/react-query"
import { dashboardKeys } from "./dashboard-keys"
import { api } from "@/lib/api-client"

import { Stats } from "../types/dashboard-types"

interface Activity {
  id: string
  title: string
  createdBy: string
  previousStatus: string
  currentStatus: string
  interactionMedium?: "Phone" | "Email" | "Meeting" | "Note"
  discussionPoints?: string
  closingReason?: string
  loggedDate: string
}

export const useDashboardInteractions = (userId: string | null) => {
  return useQuery({
    queryKey: dashboardKeys.recentInteractions(userId),
    queryFn: async () => {
      const response = await api.get<Activity[]>(`/dashboard/interactionlog`, {
        params: { userId },
      })
      return response.data
    },
  })
}

export const useDashboardTable = (userId: string | null, resource: string) => {
  return useQuery({
    queryKey: dashboardKeys.tableData.userAndResource(userId, resource),
    queryFn: async () => {
      const response = await api.get<any[]>(`/dashboard/overview`, {
        params: { userId, resource },
      })
      return response.data
    },
  })
}

export const useDashboardStats = (userId: string | null) => {
  return useQuery({
    queryKey: dashboardKeys.stats(userId),
    queryFn: async () => {
      const response = await api.get<Stats>(`/dashboard/statistics`, {
        params: { userId },
      })
      return response.data
    },
  })
}
