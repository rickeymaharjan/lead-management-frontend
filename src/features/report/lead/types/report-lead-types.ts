export type ReportLead = {
  id: string
  title: string
  createdBy: string
  created: string
  client: string
  status: string
  priority: string
  estimatedValue: number
}

export type ReportLeadStats = {
  totalLead: number
  conversionRate: number
  wonLead: number
  lostLead: number
  estimatedValue: number
}

export type ReportLeadResponse = {
  leads: ReportLead[]
  stats: ReportLeadStats
}
