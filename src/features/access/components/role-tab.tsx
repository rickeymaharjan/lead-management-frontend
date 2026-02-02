"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, Search, ShieldAlert, SearchX } from "lucide-react"
import { RoleCard } from "./role-card"
import AddRoleDialog from "./add-role-dialog"
import { useRoles } from "../queries/access-queries"
import { LoadingSpinner } from "@/components/spinner"

const RoleTab = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const { data, isLoading, isError } = useRoles()

  const roles = data || []

  const filteredRoles = roles.filter(
    (role) =>
      role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const hasNoRoles = !isLoading && roles.length === 0
  const hasNoSearchResults =
    !isLoading && roles.length > 0 && filteredRoles.length === 0

  return (
    <div className="flex flex-col h-full">
      {/* Search and Controls */}
      <div className="flex  sm:flex-row sm:items-center gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search roles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Button
          className="gap-2  sm:w-auto"
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Add Role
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
          <h3 className="text-lg font-semibold mb-2">Failed to load roles</h3>
          <p className="text-sm text-muted-foreground">
            Please try again later or contact support if the problem persists.
          </p>
        </div>
      ) : hasNoRoles ? (
        <div className="flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg flex-1">
          <ShieldAlert className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No roles yet</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            Get started by creating your first role to manage user permissions
            and access levels.
          </p>
          <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Create First Role
          </Button>
        </div>
      ) : hasNoSearchResults ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center flex-1">
          <SearchX className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No results found</h3>
          <p className="text-sm text-muted-foreground mb-4">
            No roles match "{searchQuery}". Try a different search term.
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
        <div className="grid grid-cols-1 gap-2">
          {filteredRoles.map((role) => (
            <RoleCard key={role.id} role={role} />
          ))}
        </div>
      )}

      {/* Modals */}
      {isAddDialogOpen && (
        <AddRoleDialog
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
        />
      )}
    </div>
  )
}

export default RoleTab
