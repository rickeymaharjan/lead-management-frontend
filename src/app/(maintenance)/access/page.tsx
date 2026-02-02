"use client"

import { useState } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, UserCog, Users } from "lucide-react"

import { AddModuleDialog } from "@/features/access/components/add-module-dialog"
import { AddPermissionDialog } from "@/features/access/components/add-permission-dialog"
import PermissionTab from "@/features/access/components/permission-tab"
import RoleTab from "@/features/access/components/role-tab"
import UserTab from "@/features/access/components/user-tab"

const RbacPage = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isPermissionDialogOpen, setIsPermissionDialogOpen] = useState(false)

  return (
    <div className="flex flex-col h-full p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center mb-1">
          <h1 className="text-2xl font-medium text-foreground">
            Access Control
          </h1>
        </div>
        <p className="text-accent-foreground/50 text-sm">
          Manage roles and permissions for users in the application
        </p>
      </div>
      <Tabs defaultValue="permissions" className="w-full h-full">
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="permissions" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Permissions
          </TabsTrigger>
          <TabsTrigger value="roles" className="flex items-center gap-2">
            <UserCog className="w-4 h-4" />
            Roles
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Users
          </TabsTrigger>
        </TabsList>

        <TabsContent value="permissions">
          <PermissionTab />
        </TabsContent>
        <TabsContent value="roles">
          <RoleTab />
        </TabsContent>
        <TabsContent value="users">
          <UserTab />
        </TabsContent>
      </Tabs>

      <AddModuleDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />

      <AddPermissionDialog
        isOpen={isPermissionDialogOpen}
        onClose={() => setIsPermissionDialogOpen(false)}
      />
    </div>
  )
}

export default RbacPage
