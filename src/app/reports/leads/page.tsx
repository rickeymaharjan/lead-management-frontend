"use client"
import React, { useMemo } from "react"
import { useForm } from "react-hook-form"
import { format } from "date-fns"
import { ICellRendererParams, ColDef } from "ag-grid-community"

// UI Components
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form"
import { DataTable } from "@/components/tables/data-table"

// Icons
import {
  Calendar as CalendarIcon,
  Download,
  TrendingUp,
  Users,
  Coins,
  CheckCircle2,
  XCircle,
} from "lucide-react"

// Features & Queries
import { useReportLeads } from "@/features/report/lead/queries/report-lead-queries"
import { useSalesUsers } from "@/features/access/queries/access-queries"
import { useLeadStatus } from "@/features/lead/queries/lead-queries"

// Store & Utils
import { useAuthStore } from "@/store/auth-store"
import { cn } from "@/lib/utils"
import { withProtection } from "@/lib/hoc/with-protection"
import { PermissionKeys } from "@/config/permissions"
import { formatDate } from "@/lib/format-date"
import { formatCurrency } from "@/lib/format-currency"
import { exportToCSV } from "@/lib/export-to-csv"

interface FilterFormValues {
  userId: string
  statusId: string
  dateRange: {
    from: Date | undefined
    to: Date | undefined
  }
}

interface StatCard {
  label: string
  value: string
  subvalue?: string
  icon: React.ReactNode
  color: "default" | "success" | "danger" | "warning" | "info"
}

const ICON_COLORS = {
  success: "text-green-600",
  danger: "text-red-600",
  warning: "text-amber-600",
  info: "text-blue-600",
  default: "text-muted-foreground",
} as const

const StatusCellRenderer = (params: ICellRendererParams) => {
  const priority = params.value
  const colorMap: Record<string, string> = {
    High: "bg-red-50 text-red-700 border-red-200",
    Medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
    Low: "bg-green-50 text-green-700 border-green-200",
  }
  const colorClass =
    colorMap[priority] || "bg-gray-50 text-gray-700 border-gray-200"

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        colorClass
      )}
    >
      {priority}
    </span>
  )
}

function LeadsReportPage() {
  const { data: salesUsers } = useSalesUsers()
  const { user, isManager } = useAuthStore()
  const { data: leadStatuses } = useLeadStatus()

  const defaultUserId = isManager ? "all" : user?.id ?? "all"

  const form = useForm<FilterFormValues>({
    defaultValues: {
      userId: defaultUserId,
      statusId: "all",
      dateRange: {
        from: undefined,
        to: undefined,
      },
    },
  })

  const filters = form.watch()

  // Prepare API parameters
  const selectedUserId = filters.userId === "all" ? null : filters.userId
  const selectedStatusId = filters.statusId === "all" ? null : filters.statusId
  const fromDate = filters.dateRange?.from
    ? format(filters.dateRange.from, "yyyy-MM-dd")
    : undefined
  const toDate = filters.dateRange?.to
    ? format(filters.dateRange.to, "yyyy-MM-dd")
    : undefined

  const { data: leadReport } = useReportLeads({
    userId: selectedUserId,
    statusId: selectedStatusId,
    fromDate,
    toDate,
  })

  const statCards = useMemo<StatCard[]>(() => {
    if (!leadReport?.stats) {
      return [
        {
          label: "Total Leads",
          value: "0",
          icon: <Users className="h-5 w-5" />,
          color: "info",
        },
        {
          label: "Won Deals",
          value: "0",
          subvalue: "$0k",
          icon: <CheckCircle2 className="h-5 w-5" />,
          color: "success",
        },
        {
          label: "Lost Deals",
          value: "0",
          icon: <XCircle className="h-5 w-5" />,
          color: "danger",
        },
        {
          label: "Pipeline Value",
          value: "NPR 0k",
          icon: <Coins className="h-5 w-5" />,
          color: "info",
        },
        {
          label: "Conversion Rate",
          value: "0%",
          icon: <TrendingUp className="h-5 w-5" />,
          color: "default",
        },
      ]
    }

    const { totalLead, wonLead, lostLead, estimatedValue, conversionRate } =
      leadReport.stats

    return [
      {
        label: "Total Leads",
        value: String(totalLead),
        icon: <Users className="h-5 w-5" />,
        color: "info",
      },
      {
        label: "Won Deals",
        value: String(wonLead),
        icon: <CheckCircle2 className="h-5 w-5" />,
        color: "success",
      },
      {
        label: "Lost Deals",
        value: String(lostLead),
        icon: <XCircle className="h-5 w-5" />,
        color: "danger",
      },
      {
        label: "Pipeline Value",
        value: `${formatCurrency(String(estimatedValue), "compact")}`,
        icon: <Coins className="h-5 w-5" />,
        color: "info",
      },
      {
        label: "Conversion Rate",
        value: `${conversionRate.toFixed(0)}%`,
        icon: <TrendingUp className="h-5 w-5" />,
        color: "default",
      },
    ]
  }, [leadReport?.stats])

  const columnDefs: ColDef[] = [
    {
      field: "createdBy",
      headerName: "Sales Person",
      flex: 1,
      hide: !isManager,
    },
    {
      field: "title",
      headerName: "Title",
      flex: 2,
    },
    {
      field: "client",
      headerName: "Client",
    },
    {
      field: "estimatedValue",
      headerName: "Est. Value",
      valueFormatter: (params) => formatCurrency(String(params.value)),
    },
    {
      field: "status",
      headerName: "Status",
      valueGetter: (params) => params.data?.status || "N/A",
    },
    {
      field: "priority",
      headerName: "Priority",
      cellRenderer: StatusCellRenderer,
    },
    {
      field: "created",
      headerName: "Created",
      valueFormatter: (params) => formatDate(params.value),
      flex: 1,
    },
  ]

  const getIconColor = (color: StatCard["color"]) => ICON_COLORS[color]

  const handleUserChange = (value: string) => {
    if (!isManager && value !== user?.id) return
    form.setValue("userId", value)
  }

  const handleExport = () => {
    if (!leadReport?.leads) return
    exportToCSV(leadReport.leads, "leads_report.csv")
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Header + Stats */}
      <div className="border-b border-border p-6 bg-background space-y-8">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-1">
                Leads Report
              </h1>
              <p className="text-accent-foreground/50 text-sm">
                View all leads and their statuses in the sales pipeline
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-transparent"
              onClick={handleExport}
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
          {statCards.map((card, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-lg border border-border/80 bg-card p-3 transition-all duration-200 hover:border-border hover:shadow-sm"
            >
              <p className="text-xs text-muted-foreground font-medium mb-0.5">
                {card.label}
              </p>
              <div className="flex items-baseline gap-1">
                <p className="text-lg font-semibold text-foreground">
                  {card.value}
                </p>
                {card.subvalue && (
                  <span className="text-xs font-medium text-muted-foreground">
                    · {card.subvalue}
                  </span>
                )}
              </div>
              <div
                className={`absolute bottom-3.5 right-3.5 ${getIconColor(
                  card.color
                )} opacity-60 group-hover:opacity-100 transition-opacity`}
              >
                {card.icon}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <Form {...form}>
        <div className="px-6 py-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-sm font-medium text-muted-foreground">
              Filter by:
            </span>

            {/* User Filter */}
            {isManager && (
              <FormField
                control={form.control}
                name="userId"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={handleUserChange}
                      >
                        <SelectTrigger className="h-9 w-48 text-sm border-border/60">
                          <SelectValue placeholder="All Users" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          {salesUsers?.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )}
              />
            )}

            {/* Status Filter */}
            <FormField
              control={form.control}
              name="statusId"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="h-9 w-30 text-sm border-border/60">
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        {leadStatuses?.map((status) => (
                          <SelectItem key={status.id} value={status.id}>
                            {status.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                </FormItem>
              )}
            />

            {/* Date Range Filter */}
            <FormField
              control={form.control}
              name="dateRange"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "h-9 w-56 justify-start text-left font-normal text-sm border-border/60",
                            !field.value?.from && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-1 h-4 w-4" />
                          {field.value?.from ? (
                            field.value.to ? (
                              <>
                                {format(field.value.from, "LLL d, y")} -{" "}
                                {format(field.value.to, "LLL d, y")}
                              </>
                            ) : (
                              format(field.value.from, "LLL dd, y")
                            )
                          ) : (
                            <span>Pick a date range</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          autoFocus
                          mode="range"
                          defaultMonth={field.value?.from}
                          selected={{
                            from: field.value?.from,
                            to: field.value?.to,
                          }}
                          onSelect={field.onChange}
                          numberOfMonths={2}
                        />
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>
      </Form>

      {/* Table */}
      <div className="flex-1 overflow-auto pb-6 px-6">
        <DataTable
          rowData={leadReport?.leads || []}
          columnDefs={columnDefs}
          pagination
        />
      </div>
    </div>
  )
}

export default withProtection(LeadsReportPage, {
  permissions: PermissionKeys.REPORT.VIEW_LEAD,
})
