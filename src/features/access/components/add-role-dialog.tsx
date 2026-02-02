import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState, useMemo } from "react"
import { Search } from "lucide-react"
import { createRoleSchema, CreateRoleInput } from "../types/access-schemas"
import { RoleResponse } from "../types/access-types"
import {
  useModulesWithPermissions,
  useRoleById,
} from "../queries/access-queries"
import { ModuleCard } from "./module-card"
import { useAddRole, useUpdateRole } from "../queries/access-queries"

interface AddDialogProps {
  isOpen: boolean
  onClose: () => void
  role?: RoleResponse | null
}

const AddRoleDialog = ({ isOpen, onClose, role }: AddDialogProps) => {
  const form = useForm<CreateRoleInput>({
    resolver: zodResolver(createRoleSchema),
    defaultValues: {
      name: "",
      description: "",
      permissions: [],
    },
    mode: "onSubmit",
  })

  const isEditMode = !!role
  const submitting = false
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedModules, setExpandedModules] = useState(new Set<string>())
  const { data: roleWithDetails } = useRoleById(role?.id || "")

  const { data: modulesWithPermissions, isLoading: modulesLoading } =
    useModulesWithPermissions()

  const { mutate: addRole } = useAddRole()
  const { mutate: updateRole } = useUpdateRole()

  const selectedPermissions = form.watch("permissions") || []

  // Filter modules based on search query
  const filteredModules = useMemo(() => {
    if (!modulesWithPermissions) return []

    if (!searchQuery.trim()) return modulesWithPermissions

    const query = searchQuery.toLowerCase()
    return modulesWithPermissions.filter((mod) => {
      const moduleMatch =
        mod.module.toLowerCase().includes(query) ||
        mod.moduleDescription.toLowerCase().includes(query)
      const permissionMatch = mod.permissions.some(
        (perm) =>
          perm.name.toLowerCase().includes(query) ||
          perm.description.toLowerCase().includes(query)
      )
      return moduleMatch || permissionMatch
    })
  }, [modulesWithPermissions, searchQuery])

  useEffect(() => {
    if (isOpen) {
      form.reset(
        roleWithDetails ?? {
          name: "",
          description: "",
          permissions: [],
        }
      )
      setSearchQuery("")
      setExpandedModules(new Set())
    }
  }, [isOpen, roleWithDetails, form])

  const toggleModule = (moduleId: string) => {
    const newSet = new Set(expandedModules)
    if (newSet.has(moduleId)) {
      newSet.delete(moduleId)
    } else {
      newSet.add(moduleId)
    }
    setExpandedModules(newSet)
  }

  const togglePermission = (permissionId: string, checked: boolean) => {
    const currentPermissions = form.getValues("permissions")
    if (checked) {
      form.setValue("permissions", [...currentPermissions, permissionId])
    } else {
      form.setValue(
        "permissions",
        currentPermissions.filter((id) => id !== permissionId)
      )
    }
  }

  const toggleAllModulePermissions = (
    modulePermissions: any[],
    checked: boolean
  ) => {
    const currentPermissions = form.getValues("permissions")
    const permissionIds = modulePermissions.map((p) => p.id)

    if (checked) {
      const newPermissions = [
        ...new Set([...currentPermissions, ...permissionIds]),
      ]
      form.setValue("permissions", newPermissions)
    } else {
      const newPermissions = currentPermissions.filter(
        (id) => !permissionIds.includes(id)
      )
      form.setValue("permissions", newPermissions)
    }
  }

  const isModulePartiallySelected = (modulePermissions: any[]) => {
    const permissionIds = modulePermissions.map((p) => p.id)
    const selectedCount = permissionIds.filter((id) =>
      selectedPermissions.includes(id)
    ).length
    return selectedCount > 0 && selectedCount < permissionIds.length
  }

  const isModuleFullySelected = (modulePermissions: any[]) => {
    const permissionIds = modulePermissions.map((p) => p.id)
    return (
      permissionIds.length > 0 &&
      permissionIds.every((id) => selectedPermissions.includes(id))
    )
  }

  const hasAnyPermissionSelected = (modulePermissions: any[]) => {
    const permissionIds = modulePermissions.map((p) => p.id)
    return permissionIds.some((id) => selectedPermissions.includes(id))
  }

  const filteredSelectedModules = useMemo(() => {
    if (!modulesWithPermissions) return []

    return modulesWithPermissions
      .map((mod) => ({
        ...mod,
        permissions: mod.permissions.filter((perm) =>
          selectedPermissions.includes(perm.id)
        ),
      }))
      .filter((mod) => mod.permissions.length > 0)
  }, [modulesWithPermissions, selectedPermissions])

  async function onSubmit(data: CreateRoleInput) {
    if (isEditMode && role) {
      updateRole(
        {
          id: role.id,
          ...data,
        },
        {
          onSuccess: () => {
            form.reset()
            onClose()
          },
        }
      )
    } else {
      addRole(data, {
        onSuccess: () => {
          form.reset()
          onClose()
        },
      })
    }
  }

  const handleClose = () => {
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-8xl max-h-[95vh] flex flex-col p-0 gap-0">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col flex-1 overflow-hidden"
          >
            <DialogHeader className="px-6 py-4 border-b shrink-0">
              <DialogTitle>{isEditMode ? "Edit Role" : "Add Role"}</DialogTitle>
              <DialogDescription>
                {isEditMode
                  ? "Update the role details and manage its permissions."
                  : "Create a new role by providing its details and selecting permissions."}
              </DialogDescription>
            </DialogHeader>

            <div className="flex gap-6 px-6 py-4 flex-1 overflow-hidden">
              {/* LEFT SIDE */}
              <div className="flex flex-col gap-4 flex-1">
                {/* Role Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="eg., Admin, Editor, Sales Person"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe what this role does"
                          rows={2}
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center justify-between shrink-0 -mb-2">
                  <FormLabel>Assign Permissions</FormLabel>

                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                    <Input
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-8 py-1 h-8 text-xs "
                    />
                  </div>
                </div>

                {/* Permissions Section */}
                <FormField
                  control={form.control}
                  name="permissions"
                  render={() => (
                    <FormItem className="flex flex-col flex-1 overflow-hidden">
                      <ScrollArea className="flex-1 border rounded-lg min-h-0">
                        <div className="space-y-2 p-3">
                          {modulesLoading ? (
                            <p className="text-sm text-muted-foreground text-center py-8">
                              Loading modules...
                            </p>
                          ) : filteredModules.length === 0 ? (
                            <p className="text-sm text-muted-foreground text-center py-8">
                              No modules or permissions found
                            </p>
                          ) : (
                            filteredModules.map((mod: any) => {
                              const isExpanded = expandedModules.has(mod.id)
                              const hasSelected = hasAnyPermissionSelected(
                                mod.permissions
                              )
                              const isFullySelected = isModuleFullySelected(
                                mod.permissions
                              )
                              const isPartiallySelected =
                                isModulePartiallySelected(mod.permissions)

                              return (
                                <div
                                  key={mod.id}
                                  className={` border rounded-lg transition-colors ${
                                    hasSelected
                                      ? "bg-primary/5 border-primary/20"
                                      : "border-border"
                                  }`}
                                >
                                  <div className="flex items-start gap-3 p-3">
                                    <Checkbox
                                      checked={
                                        isFullySelected
                                          ? true
                                          : isPartiallySelected
                                          ? "indeterminate"
                                          : false
                                      }
                                      onCheckedChange={(checked) =>
                                        toggleAllModulePermissions(
                                          mod.permissions,
                                          checked === true
                                        )
                                      }
                                      className="mt-1"
                                    />

                                    <button
                                      type="button"
                                      onClick={() => toggleModule(mod.id)}
                                      className="flex-1 text-left hover:opacity-70 transition-opacity"
                                    >
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <h4 className="font-semibold text-sm">
                                            {mod.module}
                                          </h4>
                                          <p className="text-xs text-muted-foreground">
                                            {mod.moduleDescription}
                                          </p>
                                        </div>
                                        <span className="text-sm text-muted-foreground ml-2">
                                          {isExpanded ? "−" : "+"}
                                        </span>
                                      </div>
                                    </button>
                                  </div>

                                  {isExpanded && (
                                    <div className="px-3 pb-3 ml-9 space-y-3 border-t pt-3">
                                      {mod.permissions.map(
                                        (permission: any) => (
                                          <div
                                            key={permission.id}
                                            className="flex items-start gap-2"
                                          >
                                            <Checkbox
                                              id={permission.id}
                                              checked={selectedPermissions.includes(
                                                permission.id
                                              )}
                                              onCheckedChange={(checked) =>
                                                togglePermission(
                                                  permission.id,
                                                  checked as boolean
                                                )
                                              }
                                              className="mt-1"
                                            />
                                            <label
                                              htmlFor={permission.id}
                                              className="cursor-pointer flex-1"
                                            >
                                              <p className="text-sm font-medium">
                                                {permission.name}
                                              </p>
                                              <p className="text-xs text-muted-foreground">
                                                {permission.description}
                                              </p>
                                            </label>
                                          </div>
                                        )
                                      )}
                                    </div>
                                  )}
                                </div>
                              )
                            })
                          )}
                        </div>
                      </ScrollArea>

                      <p className="text-xs text-muted-foreground shrink-0 mt-1">
                        {selectedPermissions.length} permission
                        {selectedPermissions.length !== 1 ? "s" : ""} selected
                      </p>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* DIVIDER */}
              <div className="w-px bg-border hidden md:flex shrink-0" />

              {/* RIGHT SIDE */}
              <div className="flex-col gap-4 w-1/3 min-w-0 hidden md:flex overflow-hidden">
                <div className="text-sm font-semibold shrink-0">
                  Selected Permissions
                </div>
                <ScrollArea className="flex-1 overflow-y-auto min-h-0">
                  {/* Add your custom content here */}
                  {!filteredSelectedModules.length && (
                    <p className="text-sm text-muted-foreground">
                      No permissions selected.
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-2">
                    {filteredSelectedModules.map((mod) => (
                      <ModuleCard
                        key={mod.id}
                        module={mod}
                        viewMode="compact"
                        showActions={false}
                        isExpanded={true}
                      />
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </div>

            <DialogFooter className="px-6 py-4 border-t shrink-0">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>

              <Button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default AddRoleDialog
