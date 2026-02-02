"use client"

import { useState } from "react"
import { DataTable } from "@/components/tables/data-table"
import { ColDef, ColGroupDef, ICellRendererParams } from "ag-grid-community"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Pencil, Plus, Search, Trash2, Users, SearchX } from "lucide-react"
import { AddUserDialog } from "./add-user-dialog"
import { useUsers } from "../queries/access-queries"
import { UserResponse } from "../types/access-types"
import { useUserById } from "../queries/access-queries"
import { useDeleteUser } from "../queries/access-queries"
import { DeleteDialog } from "@/components/delete-alert-dialog"
import { LoadingSpinner } from "@/components/spinner"

const UserTab = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserResponse | null>(null)

  const { data: userData } = useUserById(selectedUser?.id || "")
  const { data, isLoading, isError } = useUsers()
  const deleteUserMutation = useDeleteUser()

  const users = data || []

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.roles.some((role) =>
        role.toLowerCase().includes(searchQuery.toLowerCase())
      )
  )

  const hasNoUsers = !isLoading && users.length === 0
  const hasNoSearchResults =
    !isLoading && users.length > 0 && filteredUsers.length === 0

  const RolesCellRenderer = (props: ICellRendererParams) => {
    const roles = props.data.roles as string[]
    if (!roles || roles.length === 0) return null
    return (
      <div className="flex items-center gap-1 h-full">
        <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
          {roles[0]}
        </span>
        {roles.length > 1 && (
          <span className="text-xs px-1.5 py-1 bg-blue-50 text-blue-700 rounded-full">
            +{roles.length - 1}
          </span>
        )}
      </div>
    )
  }

  const StatusCellRenderer = (props: ICellRendererParams) => {
    const isActive = props.value as boolean
    return (
      <span
        className={`text-xs px-2 py-0.5 rounded-full ${
          isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
        }`}
      >
        {isActive ? "Active" : "Inactive"}
      </span>
    )
  }

  const ActionsCellRenderer = (props: ICellRendererParams) => {
    const handleEdit = () => {
      setSelectedUser(props.data)
      setIsAddDialogOpen(true)
    }

    const handleDelete = () => {
      setSelectedUser(props.data)
      setIsDeleteDialogOpen(true)
    }

    return (
      <div className="flex items-center gap h-full">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleEdit}
          className="rounded-full"
        >
          <Pencil />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          className="rounded-full text-destructive hover:text-destructive"
        >
          <Trash2 />
        </Button>
      </div>
    )
  }

  const columnDefs: (ColDef<UserResponse> | ColGroupDef<UserResponse>)[] = [
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      filter: true,
      minWidth: 120,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      filter: true,
      minWidth: 120,
    },
    {
      field: "contactNumber",
      headerName: "Contact No",
      flex: 1,
      filter: true,
      minWidth: 140,
    },
    {
      field: "companyName",
      headerName: "Company",
      flex: 1,
      filter: true,
      minWidth: 120,
    },
    {
      field: "roles",
      headerName: "Roles",
      flex: 1,
      filter: true,
      minWidth: 120,
      cellRenderer: RolesCellRenderer,
      valueGetter: (params) => params.data?.roles.join(", "),
    },
    {
      field: "isActive",
      headerName: "Status",
      flex: 1,
      filter: true,
      minWidth: 120,
      cellRenderer: StatusCellRenderer,
    },
    {
      headerName: "Actions",
      flex: 1,
      sortable: false,
      filter: false,
      minWidth: 120,
      cellRenderer: ActionsCellRenderer,
    },
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Search and Controls */}
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <LoadingSpinner />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center text-center flex-1">
          <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <span className="text-red-600 text-2xl">!</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Failed to load users</h3>
          <p className="text-sm text-muted-foreground">
            Please try again later or contact support if the problem persists.
          </p>
        </div>
      ) : hasNoUsers ? (
        <div className="flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg flex-1">
          <Users className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No users yet</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            Get started by adding your first user to manage access and
            permissions.
          </p>
          <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add First User
          </Button>
        </div>
      ) : hasNoSearchResults ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center flex-1">
          <SearchX className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No results found</h3>
          <p className="text-sm text-muted-foreground mb-4">
            No users match "{searchQuery}". Try a different search term.
          </p>
          <Button
            variant="outline"
            onClick={() => setSearchQuery("")}
            className="gap-2"
          >
            Clear Search
          </Button>
        </div>
      ) : (
        <div className="flex-1">
          <DataTable rowData={filteredUsers} columnDefs={columnDefs} />
        </div>
      )}

      {/* Modals */}
      <AddUserDialog
        isOpen={isAddDialogOpen}
        onClose={() => {
          setSelectedUser(null)
          setIsAddDialogOpen(false)
        }}
        user={userData}
      />

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        mutation={deleteUserMutation}
        variables={selectedUser?.id}
        onClose={() => {
          setSelectedUser(null)
          setIsDeleteDialogOpen(false)
        }}
      />
    </div>
  )
}

export default UserTab
