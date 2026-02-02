"use client"
import { ChevronDown, MoreVertical, Edit2, Trash2 } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { AddModuleDialog } from "./add-module-dialog"
import { AddPermissionDialog } from "./add-permission-dialog"
import { DeleteDialog } from "@/components/delete-alert-dialog"
import { useDeleteModule } from "../queries/access-queries"
import { useDeletePermission } from "../queries/access-queries"

import {
  ModuleWithPermissionsResponse,
  PermissionResponse,
} from "../types/access-types"

interface ModuleCardProps {
  module: ModuleWithPermissionsResponse
  viewMode?: "compact" | "detailed"
  showActions?: boolean
  isExpanded?: boolean
}

export function ModuleCard({
  module,
  viewMode = "detailed",
  showActions = true,
  isExpanded = false,
}: ModuleCardProps) {
  const [expanded, setExpanded] = useState(isExpanded)
  const [selectedPermission, setSelectedPermission] =
    useState<PermissionResponse | null>(null)
  const [isEditModuleOpen, setIsEditModuleOpen] = useState(false)
  const [isEditPermissionOpen, setIsEditPermissionOpen] = useState(false)
  const [isDeleteModuleOpen, setIsDeleteModuleOpen] = useState(false)
  const [isDeletePermissionOpen, setIsDeletePermissionOpen] = useState(false)

  const deleteModuleMutation = useDeleteModule()
  const deletePermissionMutation = useDeletePermission()

  return (
    <div className="rounded-lg border border-border/80 bg-card/40 backdrop-blur-sm ">
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between hover:bg-accent/30 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex gap-3 flex-1">
          <ChevronDown
            className={`w-4 translate-y-1 h-4 transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
          <div>
            <h3 className="text-sm font-semibold">{module.module}</h3>
            {viewMode === "detailed" && (
              <p className="text-xs text-muted-foreground">
                {module.moduleDescription}
              </p>
            )}
          </div>
        </div>

        <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 mx-1 rounded-full">
          {module.permissions.length}{" "}
          {module.permissions.length <= 1 ? "permission" : "permissions"}
        </span>
        {showActions && (
          <div onClick={(e) => e.stopPropagation()}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  className="flex gap-2"
                  onClick={() => {
                    setIsEditModuleOpen(true)
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="flex gap-2 text-destructive"
                  onClick={() => {
                    setIsDeleteModuleOpen(true)
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      {/* Permissions */}
      {expanded && module.permissions.length > 0 && (
        <div
          className={`border-t border-border/60 px-4  ${
            viewMode === "compact" ? "space-y-1.5 py-2" : "space-y-2 py-3"
          }`}
        >
          {module.permissions.map((p) => (
            <div
              key={p.key}
              className={`flex justify-between rounded-md hover:bg-muted/40 group ${
                viewMode === "compact" ? "p-1" : "p-2"
              }`}
            >
              <div>
                <span className="text-xs font-medium text-foreground truncate">
                  {p.name}
                </span>
                <code className="text-xs bg-muted px-1.5 py-0.5 ml-2 rounded">
                  {p.key}
                </code>
                {viewMode === "detailed" && (
                  <p className="text-xs mt-1 text-muted-foreground">
                    {p.description}
                  </p>
                )}
              </div>

              {showActions && (
                <div className="flex opacity-0 group-hover:opacity-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedPermission(p)
                      setIsEditPermissionOpen(true)
                    }}
                  >
                    <Edit2 className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedPermission(p)
                      setIsDeletePermissionOpen(true)
                    }}
                  >
                    <Trash2 className="w-3 h-3 text-destructive" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isEditModuleOpen && module && (
        <AddModuleDialog
          isOpen={isEditModuleOpen}
          onClose={() => setIsEditModuleOpen(false)}
          module={{
            id: module.id,
            name: module.module,
            description: module.moduleDescription,
            code: module.moduleCode,
          }}
        />
      )}

      {isEditPermissionOpen && selectedPermission && (
        <AddPermissionDialog
          isOpen={isEditPermissionOpen}
          onClose={() => setIsEditPermissionOpen(false)}
          permission={{
            ...selectedPermission,
            moduleId: module.id,
          }}
        />
      )}

      <DeleteDialog
        isOpen={isDeleteModuleOpen}
        onClose={() => setIsDeleteModuleOpen(false)}
        mutation={deleteModuleMutation}
        variables={module.id}
        title="Delete Module"
      />

      <DeleteDialog
        isOpen={isDeletePermissionOpen}
        onClose={() => {
          setSelectedPermission(null)
          setIsDeletePermissionOpen(false)
        }}
        mutation={deletePermissionMutation}
        variables={selectedPermission?.id}
        title="Delete Permission"
      />
    </div>
  )
}
