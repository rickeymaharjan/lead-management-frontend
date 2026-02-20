import { useQuery } from "@tanstack/react-query"
import { dashboardKeys } from "./dashboard-keys"
import { api } from "@/lib/api-client"

import {
  Activity,
  DashboardTableParams,
  Stats,
  BucketStats,
} from "../types/dashboard-types"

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

export const useDashboardBucketWiseStats = (userId: string | null) => {
  return useQuery({
    queryKey: dashboardKeys.bucketWiseStats.byUser(userId),
    queryFn: async () => {
      const response = await api.get<BucketStats>(`dashboard/bucketwise/logs`, {
        params: { userId },
      })
      return response.data
    },
  })
}
