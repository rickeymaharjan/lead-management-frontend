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
    queryKey: dashboardKeys.recentInteractions.byUser(userId),
    queryFn: async () => {
      const response = await api.get<Activity[]>(`/dashboard/interactionlog`, {
        params: { userId },
      })
      return response.data
    },
  })
}

interface DashboardTableParams {
  userId: string | null
  resource: string
  statusId?: string | null
}

export const useDashboardTable = (params: DashboardTableParams) => {
  return useQuery({
    queryKey: dashboardKeys.tableData.userAndResource(
      params.resource,
      params.userId
    ),
    queryFn: async () => {
      const response = await api.get<any[]>(`/dashboard/overview`, {
        params,
      })
      return response.data
    },
  })
}

export const useDashboardStats = (userId: string | null) => {
  return useQuery({
    queryKey: dashboardKeys.stats.byUser(userId),
    queryFn: async () => {
      const response = await api.get<Stats>(`/dashboard/statistics`, {
        params: { userId },
      })
      return response.data
    },
  })
}
