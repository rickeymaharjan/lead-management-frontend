export type TableType = "leads" | "contacts" | "clients"

export interface TableItem {
  id: string
  name: string
  email: string
  contactnumber: string
  status: string
  createdBy?: string
  followUpDate?: string
  title?: string
  client?: string
  emails?: any[]
  phones?: any[]
  priority?: string
}

export interface StatsMetrics {
  value: number | string
  details: string[]
}

export interface Stats {
  activeLeads: StatsMetrics
  conversionRate: StatsMetrics
  followUpsDue: StatsMetrics
  pipelineRevenue: StatsMetrics
}
