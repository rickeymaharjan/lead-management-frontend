"use client"
import { useState } from "react"
import { DataTable } from "@/components/tables/data-table"
import { ColDef, ColGroupDef, ICellRendererParams } from "ag-grid-community"
import { Input } from "@/components/ui/input"
import { AddContactDialog } from "@/features/contact/components/add-contact-dialog"
import { Eye, Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DeleteDialog } from "@/components/delete-alert-dialog"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// Queries
import {
  useContacts,
  useDeleteContact,
} from "@/features/contact/queries/contact-queries"

// Types
import { ContactResponse } from "@/features/contact/types/contact-types" // Assuming this path based on similar structure to CompanyResponse
import { withProtection } from "@/lib/hoc/with-protection"
import { CanAccess } from "@/features/auth/components/can-access"
import { PermissionKeys } from "@/config/permissions"
import ContactDetailSheet from "@/features/contact/components/view-contact-details"
import { formatDate } from "@/lib/format-date"

const ContactPage = () => {
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedContact, setSelectedContact] =
    useState<ContactResponse | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const deleteContactMutation = useDeleteContact()

  const { data: contacts } = useContacts()

  const ActionsCellRenderer = (props: ICellRendererParams<ContactResponse>) => {
    const handleEdit = () => {
      setIsAddDialogOpen(true)
      setSelectedContact(props.data!)
    }

    const handleDelete = () => {
      setSelectedContact(props.data!)
      setIsDeleteDialogOpen(true)
    }

    const handleView = () => {
      setSelectedContact(props.data!)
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
            <span>View Contact</span>
          </TooltipContent>
        </Tooltip>

        <CanAccess permissions={PermissionKeys.CONTACT.UPDATE}>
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
              <span>Edit Contact</span>
            </TooltipContent>
          </Tooltip>
        </CanAccess>

        <CanAccess permissions={PermissionKeys.CONTACT.DELETE}>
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
              <span>Delete Contact</span>
            </TooltipContent>
          </Tooltip>
        </CanAccess>
      </div>
    )
  }

  const rowData: ContactResponse[] = contacts || []

  const columnDefs: (ColDef<ContactResponse> | ColGroupDef<ContactResponse>)[] =
    [
      {
        field: "name",
        headerName: "Name",
      },
      {
        field: "clientName",
        headerName: "Client",
      },
      {
        headerName: "Email",
        valueGetter: (params) => params.data?.emails[0]?.email || "",
      },
      {
        headerName: "Phone",
        valueGetter: (params) => params.data?.phones[0]?.number || "",
      },
      {
        field: "designation",
        headerName: "Designation",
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
    (contact) =>
      contact.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (contact.emails[0]?.email || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      contact.address?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-1">
          <h1 className="text-2xl font-semibold text-foreground">
            Contact Persons
          </h1>
        </div>
        <p className="text-accent-foreground/50 text-sm">
          Manage and view all contact persons in your organization
        </p>
      </div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-accent-foreground/60">
          Showing {filteredRowData.length} of {rowData.length} contacts
        </div>

        <div className="flex items-center gap-2">
          <Input
            placeholder="Search..."
            className="max-w-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <CanAccess permissions={PermissionKeys.CONTACT.CREATE}>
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

      <AddContactDialog
        isOpen={isAddDialogOpen}
        onClose={() => {
          setSelectedContact(null)
          setIsAddDialogOpen(false)
        }}
        contact={selectedContact || null}
      />

      <ContactDetailSheet
        isSheetOpen={isViewSheetOpen}
        setIsSheetOpen={setIsViewSheetOpen}
        selectedContact={selectedContact}
      />

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        mutation={deleteContactMutation}
        variables={selectedContact?.id}
        title="Delete Contact"
        onSuccess={() => {
          setSelectedContact(null)
          setIsDeleteDialogOpen(false)
        }}
      />
    </div>
  )
}

export default withProtection(ContactPage, {
  permissions: PermissionKeys.CONTACT.VIEW,
})
