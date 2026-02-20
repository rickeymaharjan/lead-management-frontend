"use client"

import { useState, useMemo } from "react"
import {
  Plus,
  Search,
  Users,
  UserCheck,
  Contact,
  Eye,
  FilePenIcon,
  CircleQuestionMark,
} from "lucide-react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { ColDef, ICellRendererParams } from "ag-grid-community"

import { DataTable } from "@/components/tables/data-table"
import { formatDate } from "@/lib/format-date"
import { useDashboardTable } from "@/features/dashboard/queries/dashboard-queries"
import { useDashboardBucketWiseStats } from "@/features/dashboard/queries/dashboard-queries"

import { AddClientDialog } from "@/features/client/components/add-client-dialog"
import { AddContactDialog } from "@/features/contact/components/add-contact-dialog"
import MeetingCard from "./bucket-card"

import type { TableItem } from "@/features/dashboard/types/dashboard-types"

type TableType = "leads" | "clients" | "contacts" | "meetinglogs"
import { useRouter } from "next/navigation"
import { PermissionKeys } from "@/config/permissions"
import { CanAccess } from "@/features/auth/components/can-access"
import { LeadResponse } from "@/features/lead/types/lead-types"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import { InteractionForm } from "@/features/lead/components/interaction-form"
import { LeadDetailsSheet } from "@/features/lead/components/view-lead-sheet"
import { useLeadWithInteraction } from "@/features/lead/queries/lead-queries"
import { useAuthStore } from "@/store/auth-store"
import { useInteractionLeadStatus } from "@/features/lead/queries/lead-queries"
import { ResourceTableSkeleton } from "./resource-table-skeleton"
import ViewClientSheet from "@/features/client/components/view-sheet"
import { useClientById } from "@/features/client/queries/client-queries"
import { ClientResponse } from "@/features/client/types/client-types"
import ViewMeetingLogSheet from "@/features/meeting/components/view-meeting-sheet"
import ContactDetailSheet from "@/features/contact/components/view-contact-details"
import { ContactResponse } from "@/features/contact/types/contact-types"
import { MeetingLogResponse } from "@/features/meeting/types/meeting-types"
import TutorialTooltip from "@/components/TutorialTooltip"

// Config
const tableConfig = {
  leads: {
    label: "Leads",
    icon: <Users size={16} />,
    addLabel: "Add Lead",
    statuses: ["All", "New", "Contacted", "Qualified", "Lost"],
  },
  clients: {
    label: "Clients",
    icon: <UserCheck size={16} />,
    addLabel: "Add Client",
    statuses: ["All", "Premium", "Standard", "Basic"],
  },
  contacts: {
    label: "Contacts",
    icon: <Contact size={16} />,
    addLabel: "Add Contact",
    statuses: ["All", "Active", "Inactive"],
  },
  meetinglogs: {
    label: "Meeting Logs",
    icon: <FilePenIcon size={16} />,
    addLabel: "Log Meeting",
    statuses: ["All", "Scheduled", "Completed", "Cancelled"],
  },
} as const

// Cell Renderers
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
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}
    >
      {priority}
    </span>
  )
}

interface TableProps {
  userId: string | null
}

export function ResourceTable({ userId }: TableProps) {
  const router = useRouter()
  const { isManager } = useAuthStore()
  const [selectedTable, setSelectedTable] = useState<TableType>("leads")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [statusId, setStatusId] = useState<string | null>(null)

  // Leads
  const [selectedLead, setSelectedLead] = useState<LeadResponse | null>(null)
  const [isViewLeadSheetOpen, setIsViewLeadSheetOpen] = useState(false)
  const [isInteractionDialogOpen, setIsInteractionDialogOpen] = useState(false)
  const { data: interactions } = useLeadWithInteraction(selectedLead?.id || "")

  // Contacts
  const [isAddContactOpen, setIsAddContactOpen] = useState(false)
  const [isAddClientOpen, setIsAddClientOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState<any>(null)
  const [isViewContactSheetOpen, setIsViewContactSheetOpen] = useState(false)

  // Clients
  const [selectedClient, setSelectedClient] = useState<ClientResponse | null>(
    null
  )
  const [isViewClientSheetOpen, setIsViewClientSheetOpen] = useState(false)
  const { data: clientDetails } = useClientById(selectedClient?.id || "")

  // Meetings
  const [selectedMeeting, setSelectedMeeting] = useState<any>(null)
  const [isViewMeetingSheetOpen, setIsViewMeetingSheetOpen] = useState(false)

  const config = tableConfig[selectedTable]

  const { data, isLoading } = useDashboardTable({
    userId,
    resource: selectedTable,
    statusId,
  })
  const { data: bucketStats } = useDashboardBucketWiseStats(userId)
  console.log("Bucket Stats:", bucketStats)
  const { data: leadStatuses } = useInteractionLeadStatus()

  const LeadsActionsCellRenderer = (
    props: ICellRendererParams<LeadResponse>
  ) => {
    const handleView = () => {
      setSelectedLead(props.data!)
      setIsViewLeadSheetOpen(true)
    }

    const handleAddInteraction = () => {
      setSelectedLead(props.data!)
      setIsInteractionDialogOpen(true)
    }

    return (
      <div className="flex items-center h-full">
        {!isManager && (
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

  const ClientsActionsCellRenderer = (
    props: ICellRendererParams<ClientResponse>
  ) => {
    const handleView = () => {
      setSelectedClient(props.data!)
      setIsViewClientSheetOpen(true)
    }

    return (
      <div className="flex items-center h-full">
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

  const MeetingsActionsCellRenderer = (
    props: ICellRendererParams<MeetingLogResponse>
  ) => {
    const handleView = () => {
      setSelectedMeeting(props.data!)
      setIsViewMeetingSheetOpen(true)
    }

    return (
      <div className="flex items-center h-full">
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

  const ContactsActionsCellRenderer = (
    props: ICellRendererParams<ContactResponse>
  ) => {
    const handleView = () => {
      setSelectedContact(props.data!)
      setIsViewContactSheetOpen(true)
    }

    return (
      <div className="flex items-center h-full">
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
            <span>View Contact</span>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  }

  // Filtering
  const filteredData = useMemo(() => {
    if (isLoading || !data) return null

    let result = data

    // Status filter
    if (statusFilter !== "All") {
      result = result.filter((item) => item.status === statusFilter)
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter((item) =>
        [item.name, item.email, item.phone, item.title, item.client].some(
          (value) => value?.toLowerCase().includes(query)
        )
      )
    }

    return result
  }, [data, searchQuery, statusFilter, isLoading])

  // Column Definitions
  const columnDefs = useMemo<ColDef<TableItem>[]>(() => {
    if (selectedTable === "leads") {
      return [
        { field: "createdBy", headerName: "Sales Person", hide: !isManager },
        { field: "title", headerName: "Title", flex: 2 },
        { field: "client", headerName: "Client" },

        {
          field: "status",
          headerName: "Status",
        },
        {
          field: "priority",
          headerName: "Priority",
          cellRenderer: StatusCellRenderer,
        },
        {
          field: "followUpDate",
          headerName: "Follow-Up",
          valueFormatter: ({ value }) => formatDate(value),
        },
        {
          headerName: "Actions",
          cellRenderer: LeadsActionsCellRenderer,
          sortable: false,
          filter: false,
        },
      ]
    }

    // clients
    if (selectedTable === "clients") {
      return [
        { field: "createdBy", headerName: "Sales Person", hide: !isManager },
        { field: "name", headerName: "Name" },
        { field: "email", headerName: "Email" },
        { field: "contactnumber", headerName: "Phone" },
        {
          headerName: "Actions",
          cellRenderer: ClientsActionsCellRenderer,
          sortable: false,
          flex: 0.5,
          filter: false,
        },
      ]
    }

    // contacts
    if (selectedTable === "contacts") {
      return [
        { field: "createdBy", headerName: "Sales Person", hide: !isManager },
        { field: "name", headerName: "Name", flex: 1 },
        {
          field: "email",
          headerName: "Email",
          flex: 1,
          valueGetter: (params) => params.data?.emails?.[0]?.email || "",
        },
        {
          field: "contactnumber",
          headerName: "Phone",
          flex: 1,
          valueGetter: (params) => params.data?.phones?.[0]?.number || "",
        },
        {
          headerName: "Actions",
          cellRenderer: ContactsActionsCellRenderer,
          sortable: false,
          flex: 0.5,
          filter: false,
        },
      ]
    }

    // meeting logs
    if (selectedTable === "meetinglogs") {
      return [
        { field: "createdBy", headerName: "Sales Person", hide: !isManager },
        { field: "title", headerName: "Title" },
        { field: "client", headerName: "Client" },
        { field: "contact", headerName: "Contact Person" },
        {
          field: "startDate",
          headerName: "Date",
          valueFormatter: ({ value }) => formatDate(value),
        },
        {
          headerName: "Actions",
          cellRenderer: MeetingsActionsCellRenderer,
          sortable: false,
          flex: 0.5,
          filter: false,
        },
      ]
    }

    // Default fallback to prevent undefined return
    return []
  }, [selectedTable, isManager])

  // Handlers
  const handleTableChange = (value: TableType) => {
    setSelectedTable(value)
    setSearchQuery("")
    setStatusFilter("All")
  }

  const handleAdd = () => {
    if (selectedTable === "contacts") {
      setIsAddContactOpen(true)
      return
    }
    if (selectedTable === "clients") {
      setIsAddClientOpen(true)
      return
    }

    if (selectedTable === "meetinglogs") {
      router.push("/meetings/new")
      return
    }

    router.push("/leads/new")
  }

  return (
    <div className="flex-1 rounded-md flex flex-col">
      {/* <MeetingCard userId={userId} /> */}
      {/* Controls */}
      <div className="flex items-center justify-between mb-4 gap-2">
        <div className="flex items-center gap-2">
          <Select value={selectedTable} onValueChange={handleTableChange}>
            <SelectTrigger className="w-35 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(tableConfig).map(([key, cfg]) => (
                <SelectItem key={key} value={key as TableType}>
                  <div className="flex items-center gap-2">
                    {cfg.icon}
                    <span>{cfg.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {selectedTable === "leads" && (
            <Select
              value={statusId ?? "all"}
              onValueChange={(value) => {
                setStatusId(value === "all" ? null : value)
              }}
            >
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
          )}
        </div>

        <div className="relative flex-1 flex items-center gap-2">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <Input
            type="text"
            placeholder={`Search ${config.label.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white"
          />

          {!isManager && (
            <Button onClick={handleAdd} className="gap-2">
              <Plus size={16} />
              {config.addLabel}
            </Button>
          )}

          {selectedTable === "meetinglogs" && (
            <TutorialTooltip
              variant="custom"
              component={<MeetingCard userId={userId} />}
            >
              <Button className="gap-2 cursor-pointer" variant={"outline"}>
                <CircleQuestionMark size={16} />
              </Button>
            </TutorialTooltip>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          <ResourceTableSkeleton />
        ) : filteredData && filteredData.length > 0 ? (
          <DataTable
            rowData={filteredData}
            columnDefs={columnDefs}
            getRowStyle={(params) => {
              if (selectedTable === "leads" && params.data?.followUpDate) {
                const today = new Date()
                today.setHours(0, 0, 0, 0)
                const followUpDate = new Date(params.data.followUpDate)
                followUpDate.setHours(0, 0, 0, 0)

                if (followUpDate < today) {
                  return { background: "#fef2f2" }
                } else if (followUpDate.getTime() === today.getTime()) {
                  return { background: "#fefce8" }
                }
              }
              return undefined
            }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center border h-full border-dashed border-border rounded-md ">
            <img
              src="/illustrations/empty-2.png"
              alt="empty-state"
              width={200}
              height={200}
            />
            {/* <div className="text-gray-400 mb-2">{config.icon}</div> */}
            <p className="text-sm text-gray-500 mt-4">
              {searchQuery || statusFilter !== "All"
                ? `No ${config.label.toLowerCase()} found matching your filters`
                : `No active ${config.label.toLowerCase()} yet`}
            </p>

            {(searchQuery || statusFilter !== "All") && (
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setStatusFilter("All")
                }}
                variant="outline"
                size="sm"
                className="mt-4"
              >
                Clear Filters
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Dialogs - Quick Actions */}
      <AddContactDialog
        isOpen={isAddContactOpen}
        onClose={() => setIsAddContactOpen(false)}
      />
      <AddClientDialog
        isOpen={isAddClientOpen}
        onOpenChange={setIsAddClientOpen}
      />

      {/* Lead Actions */}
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
        open={isViewLeadSheetOpen}
        onOpenChange={setIsViewLeadSheetOpen}
      />

      {/* Clients Action */}
      <ViewClientSheet
        isSheetOpen={isViewClientSheetOpen}
        setIsSheetOpen={setIsViewClientSheetOpen}
        selectedClient={clientDetails!}
      />

      {/* Contacts Action */}
      <ContactDetailSheet
        isSheetOpen={isViewContactSheetOpen}
        setIsSheetOpen={setIsViewContactSheetOpen}
        selectedContact={selectedContact}
      />

      {/* Meetings Action */}
      <ViewMeetingLogSheet
        isSheetOpen={isViewMeetingSheetOpen}
        setIsSheetOpen={setIsViewMeetingSheetOpen}
        selectedMeeting={selectedMeeting}
      />
    </div>
  )
}
