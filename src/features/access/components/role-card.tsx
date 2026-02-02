"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Edit2, MoreVertical, Trash2 } from "lucide-react"
import { RoleDetailsSheet } from "./view-role-sheet"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { RoleResponse } from "../types/access-types"
import { DeleteDialog } from "@/components/delete-alert-dialog"
import { useDeleteRole } from "../queries/access-queries"
import AddRoleDialog from "./add-role-dialog"

interface RoleCardProps {
  role: RoleResponse
}

export const RoleCard = ({ role }: RoleCardProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const deleteRoleMutation = useDeleteRole()

  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur-sm ">
      <div
        className="px-4 py-3 flex items-center justify-between hover:bg-accent/30 cursor-pointer"
        onClick={() => setIsSheetOpen(true)}
      >
        <div className=" flex-1 ">
          <h3 className="text-sm font-semibold">{role.name}</h3>
          <p className="text-xs text-muted-foreground mb-1">
            {role.description}
          </p>
        </div>

        <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 mx-1 rounded-full">
          {role.userCount} {role.userCount <= 1 ? "user" : "users"}
        </span>
        <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 mx-1 rounded-full">
          {role.permissionCount}{" "}
          {role.permissionCount <= 1 ? "permission" : "permissions"}
        </span>
        <div onClick={(e) => e.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onSelect={(e) => {
                  setIsEditDialogOpen(true)
                }}
                className="flex gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => setIsDeleteDialogOpen(true)}
                className="flex gap-2 text-destructive"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {isSheetOpen && (
        <RoleDetailsSheet
          roleProp={role}
          isOpen={isSheetOpen}
          onClose={() => setIsSheetOpen(false)}
        />
      )}

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        mutation={deleteRoleMutation}
        variables={role.id}
        title="Delete Role"
      />

      {isEditDialogOpen && (
        <AddRoleDialog
          isOpen={isEditDialogOpen}
          onClose={() => setIsEditDialogOpen(false)}
          role={role}
        />
      )}
    </div>
  )
}
