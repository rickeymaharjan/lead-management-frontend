"use client"
import { useState } from "react"
import { DataTable } from "@/components/tables/data-table"
import { ColDef, ColGroupDef, ICellRendererParams } from "ag-grid-community"
import { Input } from "@/components/ui/input"
import { AddClientDialog } from "@/features/client/components/add-client-dialog"
import { Eye, Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DeleteDialog } from "@/components/delete-alert-dialog"
import ViewClientSheet from "@/features/client/components/view-sheet"
import { AddContactDialog } from "@/features/contact/components/add-contact-dialog"

// Queries
import {
  useClientById,
  useClients,
  useDeleteClient,
} from "@/features/client/queries/client-queries"

// Types
import { withProtection } from "@/lib/hoc/with-protection"
import { CanAccess } from "@/features/auth/components/can-access"
import { PermissionKeys } from "@/config/permissions"
import { formatDate } from "@/lib/format-date"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ClientResponse } from "@/features/client/types/client-types"

const ClientPage = () => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [contactClientId, setContactClientId] = useState<string | null>(null)
  const [isAddContactDialogOpen, setIsAddContactDialogOpen] = useState(false)
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<ClientResponse | null>(
    null
  )
  const [searchTerm, setSearchTerm] = useState("")

  const { data: clients } = useClients()
  const { data: clientDetails } = useClientById(selectedClient?.id || "")

  const handleClientCreated = (client: ClientResponse) => {
    setContactClientId(client.id)
    setIsAddDialogOpen(false)
    setIsAddContactDialogOpen(true)
  }

  const ActionsCellRenderer = (props: ICellRendererParams<ClientResponse>) => {
    const handleEdit = () => {
      setIsAddDialogOpen(true)
      setSelectedClient(props.data!)
    }

    const handleDelete = () => {
      setSelectedClient(props.data!)
      setIsDeleteDialogOpen(true)
    }

    const handleView = () => {
      setSelectedClient(props.data!)
      setIsViewSheetOpen(true)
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
            <span>View client</span>
          </TooltipContent>
        </Tooltip>

        <CanAccess permissions={PermissionKeys.CLIENT.UPDATE}>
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
              <span>Edit Client</span>
            </TooltipContent>
          </Tooltip>
        </CanAccess>

        <CanAccess permissions={PermissionKeys.CLIENT.DELETE}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDelete}
                className="rounded-full text-destructive hover:text-destructive"
              >
                <Trash2 />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <span>Delete Client</span>
            </TooltipContent>
          </Tooltip>
        </CanAccess>
      </div>
    )
  }

  const rowData: ClientResponse[] = clients || []

  const columnDefs: (ColDef<ClientResponse> | ColGroupDef<ClientResponse>)[] = [
    {
      field: "name",
      headerName: "Company",
    },
    {
      field: "email",
      headerName: "Email",
    },
    {
      field: "contactNumber",
      headerName: "Contact No.",
    },
    {
      field: "address",
      headerName: "Address",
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

  const filteredRowData = rowData.filter(
    (company) =>
      company.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.address?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-1">
          <h1 className="text-2xl font-semibold text-foreground">Clients</h1>
        </div>
        <p className="text-accent-foreground/50 text-sm">
          Manage and view all your clients here
        </p>
      </div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-accent-foreground/60">
          Showing {filteredRowData.length} of {rowData.length} clients
        </div>

        <div className="flex items-center gap-2">
          <Input
            placeholder="Search..."
            className="max-w-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <CanAccess permissions={PermissionKeys.CLIENT.CREATE}>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus /> Add
            </Button>
          </CanAccess>
        </div>
      </div>

      {/* Data Table */}
      <div className="flex-1">
        <DataTable rowData={filteredRowData} columnDefs={columnDefs} />
      </div>

      {/* Modals */}
      <AddClientDialog
        isOpen={isAddDialogOpen}
        onOpenChange={(open) => {
          setIsAddDialogOpen(open)
          if (!open) {
            setSelectedClient(null)
          }
        }}
        client={selectedClient || null}
        onSuccess={handleClientCreated}
      />

      <AddContactDialog
        isOpen={isAddContactDialogOpen}
        onClose={() => {
          setIsAddContactDialogOpen(false)
          setContactClientId(null)
        }}
        preSelectedClientId={contactClientId || ""}
      />

      {isViewSheetOpen && (
        <ViewClientSheet
          isSheetOpen={isViewSheetOpen}
          setIsSheetOpen={setIsViewSheetOpen}
          selectedClient={clientDetails!}
        />
      )}

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        mutation={useDeleteClient()}
        variables={selectedClient?.id}
        title="Delete Client"
        onSuccess={() => {
          setSelectedClient(null)
          setIsDeleteDialogOpen(false)
        }}
      />
    </div>
  )
}

export default withProtection(ClientPage, {
  permissions: PermissionKeys.CLIENT.VIEW,
})
