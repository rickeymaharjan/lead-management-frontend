"use client"

import { DataTable } from "@/components/tables/data-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PermissionKeys } from "@/config/permissions"
import { CanAccess } from "@/features/auth/components/can-access"
import ViewMeetingLogSheet from "@/features/meeting/components/view-meeting-sheet"
import { useMeetings } from "@/features/meeting/queries/meeting-queries"
import { formatDate } from "@/lib/format-date"
import { ColDef, ColGroupDef, ICellRendererParams } from "ag-grid-community"
import { AddMeetingDialog } from "@/features/meeting/components/meeting-dailog"
import { Eye, Pencil, Plus } from "lucide-react"
import Link from "next/link"
import { withProtection } from "@/lib/hoc/with-protection"

import { useState } from "react"

const MeetingsPage = () => {
  const { data } = useMeetings()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMeeting, setSelectedMeeting] = useState<any>(null)
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const ActionsCellRenderer = (props: ICellRendererParams<any>) => {
    const handleView = () => {
      setSelectedMeeting(props.data!)
      setIsViewSheetOpen(true)
    }

    const handleEdit = () => {
      setSelectedMeeting(props.data!)
      setIsEditDialogOpen(true)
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

        <CanAccess permissions={PermissionKeys.MEETING.UPDATE}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleEdit}
                className="rounded-full"
              >
                <Pencil />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <span>Edit Details</span>
            </TooltipContent>
          </Tooltip>
        </CanAccess>
      </div>
    )
  }

  const rowData = data || []

  const filteredRowData = rowData.filter((meeting) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      meeting.title?.toLowerCase().includes(searchLower) ||
      meeting.contact?.toLowerCase().includes(searchLower) ||
      meeting.client?.toLowerCase().includes(searchLower)
    )
  })

  const columnDefs: (ColDef<any> | ColGroupDef<any>)[] = [
    {
      field: "title",
      headerName: "Title",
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
      field: "startDate",
      headerName: "Start Date",
      valueFormatter: (params) => formatDate(params.value, "short"),
    },
    {
      field: "endDate",
      headerName: "End Date",
      valueFormatter: (params) => formatDate(params.value, "short"),
    },
    {
      field: "created",
      headerName: "Created At",
      valueFormatter: (params) => formatDate(params.value, "short"),
    },
    {
      headerName: "Actions",
      sortable: false,
      filter: false,
      minWidth: 120,
      cellRenderer: ActionsCellRenderer,
    },
  ]

  return (
    <div className="flex flex-col h-full p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-1">
          <h1 className="text-2xl font-medium text-foreground">Call Logs</h1>
        </div>
        <p className="text-accent-foreground/50 text-sm">
          Manage and view your meeting logs
        </p>
      </div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-accent-foreground/60">
          Showing {filteredRowData.length} of {rowData.length} logs
        </div>

        <div className="flex items-center gap-2">
          <Input
            placeholder="Search..."
            className="max-w-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <CanAccess permissions={PermissionKeys.MEETING.CREATE}>
            <Link href={"/meetings/new"}>
              <Button onClick={() => {}}>
                <Plus /> Add
              </Button>
            </Link>
          </CanAccess>
        </div>
      </div>

      {/* Data Table */}
      <div className="flex-1">
        <DataTable rowData={filteredRowData} columnDefs={columnDefs} />
      </div>

      <ViewMeetingLogSheet
        isSheetOpen={isViewSheetOpen}
        setIsSheetOpen={setIsViewSheetOpen}
        selectedMeeting={selectedMeeting}
      />

      <AddMeetingDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        meeting={selectedMeeting}
      />
    </div>
  )
}

export default withProtection(MeetingsPage, {
  permissions: PermissionKeys.MEETING.VIEW,
})
