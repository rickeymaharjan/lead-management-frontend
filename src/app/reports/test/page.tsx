"use client"

import React from "react"

import { useState, useMemo } from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Search,
  Download,
  TrendingUp,
  Users,
  DollarSign,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import { leadsData } from "./mock-data"
import { useReportLeads } from "@/features/report/lead/queries/report-lead-queries"
import { ReportLeadResponse } from "@/features/report/lead/types/report-lead-types"
import { ICellRendererParams, ColDef, ColGroupDef } from "ag-grid-community"
import { DataTable } from "@/components/tables/data-table"

type StatusFilter = "all" | "won" | "lost" | "pending"

interface StatCard {
  label: string
  value: string
  subvalue?: string
  icon: React.ReactNode
  color: "default" | "success" | "danger" | "warning" | "info"
}

export default function LeadsReportPage() {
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

  const [selectedSalesperson, setSelectedSalesperson] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredLeads = useMemo(() => {
    return leadsData.filter((lead) => {
      const matchesSalesperson =
        selectedSalesperson === "all" ||
        lead.salesperson === selectedSalesperson
      const matchesStatus =
        statusFilter === "all" || lead.status === statusFilter
      const matchesSearch =
        lead.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesSalesperson && matchesStatus && matchesSearch
    })
  }, [selectedSalesperson, statusFilter, searchQuery])

  const uniqueSalespersons = Array.from(
    new Set(leadsData.map((lead) => lead.salesperson))
  ).sort()

  const stats = useMemo(() => {
    const total = filteredLeads.length
    const won = filteredLeads.filter((l) => l.status === "won").length
    const lost = filteredLeads.filter((l) => l.status === "lost").length
    const pending = filteredLeads.filter((l) => l.status === "pending").length
    const wonValue = filteredLeads
      .filter((l) => l.status === "won")
      .reduce((sum, l) => sum + l.value, 0)
    const totalValue = filteredLeads.reduce((sum, l) => sum + l.value, 0)

    return { total, won, lost, pending, wonValue, totalValue }
  }, [filteredLeads])

  const getStatusBadgeVariant = (
    status: string
  ): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "won":
        return "default"
      case "lost":
        return "destructive"
      case "pending":
        return "secondary"
      default:
        return "outline"
    }
  }

  const statCards: StatCard[] = [
    {
      label: "Total Leads",
      value: String(stats.total),
      icon: <Users className="h-5 w-5" />,
      color: "info",
    },
    {
      label: "Won Deals",
      value: String(stats.won),
      subvalue: `$${(stats.wonValue / 1000).toFixed(0)}k`,
      icon: <CheckCircle2 className="h-5 w-5" />,
      color: "success",
    },
    {
      label: "Lost Deals",
      value: String(stats.lost),
      icon: <XCircle className="h-5 w-5" />,
      color: "danger",
    },
    {
      label: "Pipeline Value",
      value: `$${(stats.totalValue / 1000).toFixed(0)}k`,
      icon: <DollarSign className="h-5 w-5" />,
      color: "info",
    },
    {
      label: "Conversion Rate",
      value:
        stats.total > 0
          ? `${((stats.won / stats.total) * 100).toFixed(0)}%`
          : "0%",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "default",
    },
  ]

  const getCardStyles = (color: string) => {
    const styles = {
      success: "border-green-200/40 bg-green-50/40 text-green-700",
      danger: "border-red-200/40 bg-red-50/40 text-red-700",
      warning: "border-amber-200/40 bg-amber-50/40 text-amber-700",
      info: "border-blue-200/40 bg-blue-50/40 text-blue-700",
      default: "border-border/40 bg-muted/40 text-foreground",
    }
    return styles[color as keyof typeof styles] || styles.default
  }

  const getIconColor = (color: string) => {
    const colors = {
      success: "text-green-600",
      danger: "text-red-600",
      warning: "text-amber-600",
      info: "text-blue-600",
      default: "text-muted-foreground",
    }
    return colors[color as keyof typeof colors] || colors.default
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Header */}
      <div className="border-b border-border p-6 bg-background space-y-8">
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

            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-transparent"
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-5 gap-2.5">
          {statCards.map((card, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-lg border border-border/80 bg-card p-3 transition-all duration-200 hover:border-border hover:shadow-sm"
            >
              {/* Label */}
              <p className="text-xs text-muted-foreground font-medium mb-0.5">
                {card.label}
              </p>

              {/* Value + Subvalue */}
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

              {/* Icon bottom-left */}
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

      {/* Filters Section */}
      <div className="px-6 py-3">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-medium text-muted-foreground">
            Filter by:
          </span>

          <Select
            value={selectedSalesperson}
            onValueChange={setSelectedSalesperson}
          >
            <SelectTrigger className="h-9 w-48 text-sm border-border/60">
              <SelectValue placeholder="Select salesperson" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Salespeople</SelectItem>
              {uniqueSalespersons.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value as StatusFilter)}
          >
            <SelectTrigger className="h-9 w-40 text-sm border-border/60">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="won">Won</SelectItem>
              <SelectItem value="lost">Lost</SelectItem>
            </SelectContent>
          </Select>

          <div className="relative flex-1 max-w-sm ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search company, contact..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-sm border-border/60"
            />
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="flex-1 overflow-auto pb-6">
        <DataTable rowData={rowData} columnDefs={columnDefs} />

        {/* <div className="border-b border-border">
          <Table className="text-sm">
            <TableHeader className="sticky top-0 bg-muted/70 border-b border-border/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="h-10 font-semibold px-8 py-3 text-left text-foreground">
                  Company
                </TableHead>
                <TableHead className="h-10 font-semibold px-8 py-3 text-left text-foreground">
                  Contact
                </TableHead>
                <TableHead className="h-10 font-semibold px-8 py-3 text-left text-foreground">
                  Email
                </TableHead>
                <TableHead className="h-10 font-semibold px-8 py-3 text-right text-foreground">
                  Deal Value
                </TableHead>
                <TableHead className="h-10 font-semibold px-8 py-3 text-left text-foreground">
                  Status
                </TableHead>
                <TableHead className="h-10 font-semibold px-8 py-3 text-left text-foreground">
                  Sales Rep
                </TableHead>
                <TableHead className="h-10 font-semibold px-8 py-3 text-left text-foreground">
                  Date Created
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead, idx) => (
                  <TableRow
                    key={lead.id}
                    className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                  >
                    <TableCell className="px-8 py-4 font-semibold text-foreground">
                      {lead.companyName}
                    </TableCell>
                    <TableCell className="px-8 py-4 text-muted-foreground">
                      {lead.contactPerson}
                    </TableCell>
                    <TableCell className="px-8 py-4 text-muted-foreground text-sm">
                      {lead.email}
                    </TableCell>
                    <TableCell className="px-8 py-4 text-right font-semibold text-foreground">
                      ${lead.value.toLocaleString()}
                    </TableCell>
                    <TableCell className="px-8 py-4">
                      <Badge
                        variant={getStatusBadgeVariant(lead.status)}
                        className="text-xs font-medium"
                      >
                        {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-8 py-4 text-muted-foreground text-sm">
                      {lead.salesperson}
                    </TableCell>
                    <TableCell className="px-8 py-4 text-muted-foreground text-sm">
                      {new Date(lead.createdDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-20 text-muted-foreground font-medium text-base"
                  >
                    No leads found. Try adjusting your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div> */}
      </div>

      {/* Footer */}
      {/* <div className="border-t border-border bg-muted/20 px-8 py-4 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {filteredLeads.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-foreground">
            {leadsData.length}
          </span>{" "}
          leads
        </span>
        <span className="text-sm font-medium text-muted-foreground">
          {((filteredLeads.length / leadsData.length) * 100).toFixed(0)}% of
          total
        </span>
      </div> */}
    </div>
  )
}
