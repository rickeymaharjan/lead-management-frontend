"use client"
import { useState } from "react"
import { DataTable } from "@/components/tables/data-table"
import { ColDef, ColGroupDef, ICellRendererParams } from "ag-grid-community"
import { Input } from "@/components/ui/input"
import { AddCompanyDialog } from "@/features/company/components/add-company-dialog"
import { Eye, Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DeleteDialog } from "@/components/delete-alert-dialog"
import { CanAccess } from "@/features/auth/components/can-access"
import { PermissionKeys } from "@/config/permissions"
import { withProtection } from "@/lib/hoc/with-protection"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// Queries
import {
  useCompanies,
  useDeleteCompany,
} from "@/features/company/queries/company-queries"

// Types
import { CompanyResponse } from "@/features/company/types/company-types"
import { formatDate } from "@/lib/format-date"

const CompanyPage = () => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedCompany, setSelectedCompany] =
    useState<CompanyResponse | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const { data: companies } = useCompanies()

  const ActionsCellRenderer = (props: ICellRendererParams<CompanyResponse>) => {
    const handleView = () => {
      console.log("View company", props.data)
    }

    const handleEdit = () => {
      setIsAddDialogOpen(true)
      setSelectedCompany(props.data!)
    }

    const handleDelete = () => {
      setSelectedCompany(props.data!)
      setIsDeleteDialogOpen(true)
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
            <span>View Company</span>
          </TooltipContent>
        </Tooltip>

        <CanAccess permissions={PermissionKeys.COMPANY.UPDATE}>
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
              <span>Edit Company</span>
            </TooltipContent>
          </Tooltip>
        </CanAccess>

        <CanAccess permissions={PermissionKeys.COMPANY.DELETE}>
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
              <span>Delete Company</span>
            </TooltipContent>
          </Tooltip>
        </CanAccess>
      </div>
    )
  }

  const rowData: CompanyResponse[] = companies?.data || []

  const columnDefs: (ColDef<CompanyResponse> | ColGroupDef<CompanyResponse>)[] =
    [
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
        valueFormatter: (params) => formatDate(params.value),
      },
      {
        headerName: "Actions",
        sortable: false,
        filter: false,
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
          <h1 className="text-2xl font-medium text-foreground">Companies</h1>
        </div>
        <p className="text-accent-foreground/50 text-sm">
          Manage and view all companies in your organization
        </p>
      </div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-accent-foreground/60">
          Showing {filteredRowData.length} of {rowData.length} companies
        </div>

        <div className="flex items-center gap-2">
          <Input
            placeholder="Search..."
            className="max-w-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <CanAccess permissions={PermissionKeys.COMPANY.CREATE}>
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
      {isAddDialogOpen && (
        <AddCompanyDialog
          isOpen={isAddDialogOpen}
          onClose={() => {
            setSelectedCompany(null)
            setIsAddDialogOpen(false)
          }}
          company={selectedCompany || null}
        />
      )}

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        mutation={useDeleteCompany()}
        variables={selectedCompany?.id}
        title="Delete Company"
        onSuccess={() => {
          setSelectedCompany(null)
          setIsDeleteDialogOpen(false)
        }}
      />
    </div>
  )
}

export default withProtection(CompanyPage, {
  permissions: PermissionKeys.COMPANY.VIEW,
})
