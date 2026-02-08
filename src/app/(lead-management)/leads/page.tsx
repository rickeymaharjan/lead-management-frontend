"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, Pencil, Plus, Trash2 } from "lucide-react"

import { DataTable } from "@/components/tables/data-table"
import { InteractionForm } from "@/features/lead/components/interaction-form"
import { LeadDetailsSheet } from "@/features/lead/components/view-lead-sheet"

import { withProtection } from "@/lib/hoc/with-protection"
import { CanAccess } from "@/features/auth/components/can-access"
import { formatDate } from "@/lib/format-date"

import { ColDef, ColGroupDef, ICellRendererParams } from "ag-grid-community"
import {
  useLeadWithInteraction,
  useLeads,
} from "@/features/lead/queries/lead-queries"
import { LeadResponse } from "@/features/lead/types/lead-types"

import { PermissionKeys } from "@/config/permissions"
import { cn } from "@/lib/utils"

const LeadsPage = () => {
  const [isInteractionDialogOpen, setIsInteractionDialogOpen] = useState(false)
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<LeadResponse | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("open")
  const { data } = useLeads()

  const { data: interactions } = useLeadWithInteraction(selectedLead?.id || "")

  const StatusCellRenderer = (params: ICellRendererParams) => {
    const priority = params.value
    const colorMap: Record<string, string> = {
      High: "bg-red-100 text-red-700 border-red-200",
      Medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
      Low: "bg-green-100 text-green-700 border-green-200",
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

  const ActionsCellRenderer = (props: ICellRendererParams<LeadResponse>) => {
    const handleView = () => {
      setSelectedLead(props.data!)
      setIsViewSheetOpen(true)
    }

    const handleAddInteraction = () => {
      setSelectedLead(props.data!)
      setIsInteractionDialogOpen(true)
    }

    return (
      <div className="flex items-center h-full">
        {activeTab === "open" && (
          <CanAccess permissions={PermissionKeys.LEAD.CREATE}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleAddInteraction}
                  className="rounded-full"
                >
                  <Plus />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <span>Log Interaction</span>
              </TooltipContent>
            </Tooltip>
          </CanAccess>
        )}

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleView}
              className="rounded-full"
            >
              <Eye />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <span>View Details</span>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  }

  const rowData = data || []

  const columnDefs: (ColDef<LeadResponse> | ColGroupDef<LeadResponse>)[] = [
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
      field: "contact",
      headerName: "Contact Person",
    },
    {
      field: "status",
      headerName: "Status",
      valueGetter: (params) => {
        const status = params.data?.status || "N/A"
        return params.data?.isClosed ? `${status} (Closed)` : status
      },
    },
    {
      field: "priority",
      headerName: "Priority",
      cellRenderer: StatusCellRenderer,
    },
    {
      field: "estimatedValue",
      headerName: "Est. Value",
      valueFormatter: (p) => `NPR ${Number(p.value).toLocaleString()}`,
    },
    {
      field: "lastInteractionDate",
      headerName: activeTab === "open" ? "Last Interaction" : "Closed On",
      valueFormatter: (params) =>
        params.value ? formatDate(params.value, "short") : "N/A",
    },
    {
      field: "followUpDate",
      headerName: "Next Follow Up",
      valueFormatter: (params) =>
        params.value ? formatDate(params.value, "short") : "N/A",
      hide: activeTab === "closed",
    },
    {
      headerName: "Actions",

      sortable: false,
      filter: false,
      cellRenderer: ActionsCellRenderer,
    },
  ]

  // Filter leads based on search and tab
  const openLeads = rowData.filter(
    (lead) =>
      !lead.isClosed &&
      lead.title?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const closedLeads = rowData.filter(
    (lead) =>
      lead.isClosed &&
      lead.title?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-1">
          <h1 className="text-2xl font-medium text-foreground">Leads</h1>
        </div>
        <p className="text-accent-foreground/50 text-sm">
          Manage and view your leads and their interactions
        </p>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="flex-1 flex flex-col"
      >
        <div className="mb-2 flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="open" className="px-6">
              Open ({openLeads.length})
            </TabsTrigger>
            <TabsTrigger value="closed" className="px-6">
              Closed ({closedLeads.length})
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <Input
              placeholder="Search..."
              className="max-w-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <CanAccess permissions={PermissionKeys.CLIENT.CREATE}>
              <Link href={"/leads/new"}>
                <Button>
                  <Plus /> Add
                </Button>
              </Link>
            </CanAccess>
          </div>
        </div>

        <TabsContent value="open" className="flex-1 mt-0">
          <DataTable
            rowData={openLeads}
            columnDefs={columnDefs}
            getRowStyle={(params) => {
              const followUpDate = params.data?.followUpDate
              if (!followUpDate) return undefined

              const today = new Date()
              today.setHours(0, 0, 0, 0)

              const followUp = new Date(followUpDate)
              followUp.setHours(0, 0, 0, 0)

              if (followUp < today) {
                return { background: "#fef2f2" }
              } else if (followUp.getTime() === today.getTime()) {
                return { background: "#fefce8" }
              }
              return undefined
            }}
          />
        </TabsContent>

        <TabsContent value="closed" className="flex-1 mt-0">
          <DataTable rowData={closedLeads} columnDefs={columnDefs} />
        </TabsContent>
      </Tabs>

      <InteractionForm
        isOpen={isInteractionDialogOpen}
        onOpenChange={(open) => {
          setIsInteractionDialogOpen(open)
          if (!open) {
            setSelectedLead(null)
          }
        }}
        lead={selectedLead || null}
      />

      <LeadDetailsSheet
        lead={interactions || null}
        open={isViewSheetOpen}
        onOpenChange={setIsViewSheetOpen}
      />
    </div>
  )
}

export default withProtection(LeadsPage, {
  permissions: PermissionKeys.LEAD.VIEW,
})
