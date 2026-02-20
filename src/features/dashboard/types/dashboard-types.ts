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
  contact?: string
  startDate?: string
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

export interface Activity {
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

export interface DashboardTableParams {
  userId: string | null
  resource: string
  statusId?: string | null
}

export interface BucketStats {
  createdBy: string
  buckets: {
    label: string
    count: number
    percent: number
  }[]
  month: string
}
