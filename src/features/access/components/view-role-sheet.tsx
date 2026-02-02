"use client"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ModuleCard } from "./module-card"
import { Users, Shield, Mail, Phone, CheckCircle2, XCircle } from "lucide-react"
import { RoleResponse, RoleWithDetailsResponse } from "../types/access-types"
import {
  useModulesWithPermissions,
  useRoleById,
} from "../queries/access-queries"
import { useMemo } from "react"

interface RoleDetailsSheetProps {
  roleProp: RoleResponse
  isOpen: boolean
  onClose: () => void
}

export const RoleDetailsSheet = ({
  roleProp,
  isOpen,
  onClose,
}: RoleDetailsSheetProps) => {
  const { data: role } = useRoleById(roleProp.id)
  const { data: modulesWithPermissions, isLoading: modulesLoading } =
    useModulesWithPermissions()

  const filteredSelectedModules = useMemo(() => {
    if (!modulesWithPermissions) return []

    return modulesWithPermissions
      .map((mod) => ({
        ...mod,
        permissions: mod.permissions.filter((perm) =>
          role?.permissions.includes(perm.id)
        ),
      }))
      .filter((mod) => mod.permissions.length > 0)
  }, [modulesWithPermissions, role?.permissions])

  if (!role) {
    return null
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto p-0">
        <SheetHeader className="px-6 pt-6 pb-1">
          <SheetTitle className="text-2xl">{role.name}</SheetTitle>
          <SheetDescription>
            Role details and module permissions
          </SheetDescription>
        </SheetHeader>

        <div className="px-6 pb-6 space-y-4">
          {/* Role Description */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Description
            </h3>
            <p className="text-sm text-foreground">{role.description}</p>
          </div>

          <Separator />

          {/* Tabs Section */}
          <Tabs defaultValue="users" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="users" className="text-xs">
                <Users className="h-3.5 w-3.5 mr-1.5" />
                Users ({role.users.length})
              </TabsTrigger>
              <TabsTrigger value="modules" className="text-xs">
                <Shield className="h-3.5 w-3.5 mr-1.5" />
                Permissions ({role.permissions.length})
              </TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users" className="mt-2 space-y-3">
              {role.users.length === 0 ? (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  No users assigned to this role
                </div>
              ) : (
                <div className="space-y-1.5">
                  {role.users.map((user) => (
                    <div
                      key={user.id}
                      className="border rounded-lg p-2.5 hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center text-muted-foreground font-medium text-sm shrink-0">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium truncate">
                              {user.name}
                            </span>
                            {user.isActive ? (
                              <Badge
                                variant="outline"
                                className="h-5 px-1.5 text-xs bg-green-50 text-green-700 border-green-200 shrink-0"
                              >
                                <CheckCircle2 className="h-3 w-3 mr-0.5" />
                                Active
                              </Badge>
                            ) : (
                              <Badge
                                variant="outline"
                                className="h-5 px-1.5 text-xs bg-gray-50 text-gray-700 border-gray-200 shrink-0"
                              >
                                <XCircle className="h-3 w-3 mr-0.5" />
                                Inactive
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-3 w-3 shrink-0" />
                              <span className="truncate">{user.email}</span>
                            </div>
                            {user.contactNumber && (
                              <div className="flex items-center gap-1.5">
                                <Phone className="h-3 w-3 shrink-0" />
                                <span>{user.contactNumber}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Modules Tab */}
            <TabsContent value="modules" className="mt-2 space-y-3">
              {/* <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Module Access
                </h3>
                <Badge variant="outline" className="text-xs">
                  {filteredSelectedModules.length}
                </Badge>
              </div> */}

              <div className="space-y-2">
                {filteredSelectedModules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    viewMode="compact"
                    showActions={false}
                    isExpanded={true}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  )
}
