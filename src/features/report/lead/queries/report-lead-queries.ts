import { useQuery } from "@tanstack/react-query"
import { reportLeadKeys } from "./report-lead-keys"
import { api } from "@/lib/api-client"
import { ReportLeadResponse } from "../types/report-lead-types"

interface ReportLeadParams {
  userId?: string | null
  fromDate?: string
  toDate?: string
  statusId?: string | null
}

export const useReportLeads = (params: ReportLeadParams) => {
  return useQuery({
    queryKey: reportLeadKeys.listWithParams(params),
    queryFn: async () => {
      const response = await api.get<ReportLeadResponse>("/reports/leads", {
        params,
      })
      return response.data
    },
  })
}
