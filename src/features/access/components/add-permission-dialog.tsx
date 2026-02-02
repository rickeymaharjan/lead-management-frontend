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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import {
  createPermissionSchema,
  CreatePermissionInput,
} from "../types/access-schemas"

import {
  useModules,
  useAddPermission,
  useUpdatePermission,
} from "../queries/access-queries"

import { useEffect } from "react"
import { PermissionResponse } from "../types/access-types"

interface AddDialogProps {
  isOpen: boolean
  onClose: () => void
  permission?: PermissionResponse | null
}

export function AddPermissionDialog({
  isOpen,
  onClose,
  permission,
}: AddDialogProps) {
  const isEditMode = !!permission

  const form = useForm<CreatePermissionInput>({
    resolver: zodResolver(createPermissionSchema),
    defaultValues: {
      name: "",
      key: "",
      code: "",
      description: "",
      moduleId: "",
    },
    mode: "onSubmit",
  })

  const { mutate: addPermission, isPending: isAdding } = useAddPermission()
  const { mutate: updatePermission, isPending: isUpdating } =
    useUpdatePermission()
  const { data: modules, isLoading: modulesLoading } = useModules()

  const moduleId = useWatch({
    control: form.control,
    name: "moduleId",
  })

  const code = useWatch({
    control: form.control,
    name: "code",
  })

  const selectedModule = modules?.find((mod) => mod.id === moduleId)

  const submitting = isAdding || isUpdating

  // Prefill form when editing
  useEffect(() => {
    if (isOpen) {
      if (permission) {
        const codeFromKey = permission.key.split(":")[1] || "default"
        form.reset({
          name: permission.name,
          description: permission.description,
          key: permission.key,
          code: codeFromKey,
          moduleId: permission.moduleId,
        })
      } else {
        form.reset({
          name: "",
          description: "",
          key: "",
          code: "",
          moduleId: "",
        })
      }
    }
  }, [isOpen, permission, form])

  async function onSubmit(data: CreatePermissionInput) {
    const { code, ...restData } = data
    const payload = {
      ...restData,
      key: `${selectedModule?.code}:${code
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")}`,
    }

    if (isEditMode && permission) {
      updatePermission(
        { id: permission.id, ...payload },
        {
          onSuccess: () => {
            form.reset()
            onClose()
          },
        }
      )
    } else {
      addPermission(payload, {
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
      <DialogContent className="sm:max-w-xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>
                {isEditMode ? "Edit Permisssion" : "Add Permissions"}
              </DialogTitle>
              <DialogDescription>
                {isEditMode
                  ? "Update the permission details below. Note: Module and key cannot be changed."
                  : "Create a new permission for your system. Organize by resource and action."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              {/* Module Select */}
              <FormField
                control={form.control}
                name="moduleId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Module</FormLabel>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={modulesLoading || isEditMode}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a module" />
                        </SelectTrigger>
                        <SelectContent>
                          {modules?.map((mod) => (
                            <SelectItem key={mod.id} value={mod.id}>
                              {mod.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Permission Name</FormLabel>
                    <FormControl>
                      <Input placeholder="eg., Create User" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Action */}
              {!isEditMode && (
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Action</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="eg., create, publish, review"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Allows creating a new user in the system"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isEditMode ? (
                <div className="space-y-2 p-4 bg-muted/40 rounded-lg border border-border">
                  <span className="text-base font-semibold">
                    Permission Key
                  </span>
                  <p className="text-sm text-muted-foreground mb-3">
                    This ID is automatically generated and used internally by
                    your system and cannot be changed
                  </p>
                  <div className="p-3 rounded-md bg-background border border-border text-sm font-mono font-semibold text-foreground">
                    {permission?.key}
                  </div>
                </div>
              ) : (
                selectedModule &&
                code && (
                  <div className="space-y-2 p-4 bg-muted/40 rounded-lg border border-border">
                    <span className="text-base font-semibold">
                      Permission Key
                    </span>
                    <p className="text-sm text-muted-foreground mb-3">
                      This ID is automatically generated and used internally by
                      your system
                    </p>
                    <div className="p-3 rounded-md bg-background border border-border text-sm font-mono font-semibold text-foreground">
                      {`${selectedModule?.code}:${code
                        .toLowerCase()
                        .trim()
                        .replace(/\s+/g, "-")}`}
                    </div>
                  </div>
                )
              )}
            </div>

            <DialogFooter>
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
