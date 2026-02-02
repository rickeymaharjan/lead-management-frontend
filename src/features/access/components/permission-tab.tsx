import { ModuleCard } from "./module-card"

import { Button } from "@/components/ui/button"
import { Plus, Search, FolderOpen, SearchX } from "lucide-react"

import { AddModuleDialog } from "@/features/access/components/add-module-dialog"
import { AddPermissionDialog } from "@/features/access/components/add-permission-dialog"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { useModulesWithPermissions } from "../queries/access-queries"
import { LoadingSpinner } from "@/components/spinner"

const PermissionTab = () => {
  const { data, isLoading, isError } = useModulesWithPermissions()

  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isPermissionDialogOpen, setIsPermissionDialogOpen] = useState(false)

  const modules = data || []

  const filteredModules = modules.filter(
    (module) =>
      module.module.toLowerCase().includes(searchQuery.toLowerCase()) ||
      module.moduleDescription.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const hasNoModules = !isLoading && modules.length === 0
  const hasNoSearchResults =
    !isLoading && modules.length > 0 && filteredModules.length === 0

  return (
    <div className="flex flex-col h-full pb-6 ">
      {/* Search and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search modules..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <Button
            onClick={() => setIsPermissionDialogOpen(true)}
            variant="outline"
            className="gap-2 flex-1"
          >
            <Plus className="h-4 w-4" />
            Add Permission
          </Button>
          <Button
            onClick={() => setIsDialogOpen(true)}
            className="gap-2 flex-1"
          >
            <Plus className="h-4 w-4" />
            Add Module
          </Button>
        </div>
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
          <h3 className="text-lg font-semibold mb-2">Failed to load modules</h3>
          <p className="text-sm text-muted-foreground">
            Please try again later or contact support if the problem persists.
          </p>
        </div>
      ) : hasNoModules ? (
        <div className="flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg flex-1">
          <FolderOpen className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No modules yet</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            Get started by adding your first module to manage permissions and
            access control.
          </p>
          <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add First Module
          </Button>
        </div>
      ) : hasNoSearchResults ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center flex-1">
          <SearchX className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No results found</h3>
          <p className="text-sm text-muted-foreground mb-4">
            No modules match "{searchQuery}". Try a different search term.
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
          {filteredModules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              viewMode="detailed"
              showActions={true}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {isDialogOpen && (
        <AddModuleDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
        />
      )}

      {isPermissionDialogOpen && (
        <AddPermissionDialog
          isOpen={isPermissionDialogOpen}
          onClose={() => setIsPermissionDialogOpen(false)}
        />
      )}
    </div>
  )
}

export default PermissionTab
