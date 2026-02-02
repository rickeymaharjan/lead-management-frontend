import { useQuery } from "@tanstack/react-query"
import { reportLeadKeys } from "./report-lead-keys"
import { api } from "@/lib/api-client"
import { ReportLeadResponse } from "../types/report-lead-types"

export const useReportLeads = () => {
  return useQuery({
    queryKey: reportLeadKeys.list,
    queryFn: async () => {
      const response = await api.get<ReportLeadResponse[]>("/reports/leads")
      return response.data
    },
  })
}
