"use client"

import { PermissionKeys } from "@/config/permissions"
import { withProtection } from "@/lib/hoc/with-protection"
import { DataTable } from "@/components/tables/data-table"
import { ReportLeadResponse } from "@/features/report/lead/types/report-lead-types"
import { useReportLeads } from "@/features/report/lead/queries/report-lead-queries"
import { ColDef, ColGroupDef, ICellRendererParams } from "ag-grid-community"
import { formatDate } from "@/lib/date"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

const LeadReport = () => {
  const { data: leadReport } = useReportLeads()

  const StatusCellRenderer = (props: ICellRendererParams) => {
    const status = props.value as string
    const statusConfig = {
      low: "bg-green-100 text-green-700",
      medium: "bg-yellow-100 text-yellow-700",
      high: "bg-red-100 text-red-700",
    }

    const colorClass =
      statusConfig[status?.toLowerCase() as keyof typeof statusConfig] ||
      "bg-gray-100 text-gray-700"

    return (
      <span className={`text-xs px-2 py-0.5 rounded-full ${colorClass}`}>
        {status?.charAt(0).toUpperCase() + status?.slice(1) || "N/A"}
      </span>
    )
  }

  const rowData = leadReport || []

  const columnDefs: (
    | ColDef<ReportLeadResponse>
    | ColGroupDef<ReportLeadResponse>
  )[] = [
    {
      field: "createdBy",
      headerName: "Sales Person",
      flex: 1,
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
      field: "status",
      headerName: "Status",
      valueGetter: (params) => {
        const status = params.data?.status || "N/A"
        return status
      },
    },
    {
      field: "priority",
      headerName: "Priority",
      cellRenderer: StatusCellRenderer,
    },
  ]

  return (
    <div className="flex flex-col h-full p-6 bg-background overflow-hidden">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="">
            <h1 className="text-2xl font-medium text-foreground mb-1">
              Leads Report
            </h1>
            <p className="text-accent-foreground/50 text-sm">
              Track and manage leads across your sales team
            </p>
          </div>

          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <DataTable rowData={rowData} columnDefs={columnDefs} />
    </div>
  )
}

export default withProtection(LeadReport, {
  permissions: PermissionKeys.REPORT.VIEW_LEAD,
})
