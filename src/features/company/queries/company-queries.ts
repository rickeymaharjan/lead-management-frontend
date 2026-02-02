import { api } from "@/lib/api-client"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { companyKeys } from "./company-keys"
import { CompanyResponse, UpdateCompanyInput } from "../types/company-types"
import { CreateCompanyInput } from "../types/company-schemas"

export const useCompanies = () => {
  return useQuery({
    queryKey: companyKeys.list(),
    queryFn: () => api.get<CompanyResponse[]>("/companies"),
  })
}

export const useAddCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (company: CreateCompanyInput) =>
      api.post<CompanyResponse>("/companies", company),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.list() })
    },
  })
}

export const useUpdateCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...data }: UpdateCompanyInput) =>
      api.patch<CompanyResponse>(`/companies/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.list() })
    },
  })
}

export const useDeleteCompany = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => api.delete(`/companies/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.list() })
    },
  })
}
