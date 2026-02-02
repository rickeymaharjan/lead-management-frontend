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
import {
  Form,
  FormControl,
  FormDescription,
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
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"

// You'll need to create this schema
import { createUserSchema, CreateUserInput } from "../types/access-schemas"

// You'll need to create these queries
import { useAddUser, useUpdateUser } from "../queries/access-queries"

// You'll need to define these types
import { UserResponse } from "../types/access-types"
import { CompanyResponse } from "@/features/company/types/company-types"
import { RoleResponse } from "../types/access-types"
import { useCompanies } from "@/features/company/queries/company-queries"
import { useRoles } from "../queries/access-queries"

interface AddUserDialogProps {
  isOpen: boolean
  onClose: () => void
  user?: UserResponse | null
}

export function AddUserDialog({ isOpen, onClose, user }: AddUserDialogProps) {
  const isEditMode = !!user

  const form = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      contactNumber: "",
      companyId: "",
      roles: [],
      isActive: true,
    },
    mode: "onSubmit",
  })

  const { data: companyData, isLoading: companiesLoading } = useCompanies()
  const companies: CompanyResponse[] = companyData?.data || []

  const { data, isLoading: rolesLoading } = useRoles()
  const roles: RoleResponse[] = data || []

  const { mutate: addUser, isPending: isAdding } = useAddUser()
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUser()

  const submitting = isAdding || isUpdating

  // Prefill form when editing
  useEffect(() => {
    if (isOpen) {
      if (user) {
        form.setValue("name", user.name)
        form.setValue("email", user.email)
        form.setValue("companyId", user.companyId)
        form.setValue("roles", user.roles)
        form.setValue("contactNumber", user.contactNumber ?? "")
        form.setValue("isActive", user.isActive)
      } else {
        form.setValue("name", "")
        form.setValue("email", "")
        form.setValue("companyId", "")
        form.setValue("roles", [])
        form.setValue("contactNumber", "")
        form.setValue("isActive", true)
      }
    }
  }, [isOpen, user, form])

  function onSubmit(data: CreateUserInput) {
    const payload = {
      ...data,
      name: data.name.trim(),
      email: data.email.toLowerCase().trim(),
    }

    if (isEditMode && user) {
      updateUser(
        { id: user.id, ...payload },
        {
          onSuccess: () => {
            form.reset()
            onClose()
          },
        }
      )
    } else {
      addUser(
        { ...payload, password: "" },
        {
          onSuccess: () => {
            form.reset()
            onClose()
          },
        }
      )
    }
  }

  const handleClose = () => {
    form.reset()
    onClose()
  }

  const handleSubmit = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl max-h-[95vh] overflow-y-auto">
        <Form {...form}>
          <div>
            <DialogHeader>
              <DialogTitle>{isEditMode ? "Edit User" : "Add User"}</DialogTitle>
              <DialogDescription>
                {isEditMode
                  ? "Update the user details and permissions."
                  : "Create a new user account and assign roles and company."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Contact Number */}
                <FormField
                  control={form.control}
                  name="contactNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Number</FormLabel>
                      <FormControl>
                        <Input placeholder="1234567890" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Company Selection */}
              <FormField
                control={form.control}
                name="companyId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a company" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {companies.map((company) => (
                          <SelectItem key={company.id} value={company.id}>
                            {company.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Roles Selection */}
              <FormField
                control={form.control}
                name="roles"
                render={() => (
                  <FormItem>
                    <FormLabel className="mb-1">Roles</FormLabel>

                    <div className="space-y-1.5">
                      {roles.map((role) => (
                        <FormField
                          key={role.id}
                          control={form.control}
                          name="roles"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={role.id}
                                className="flex flex-row items-start space-x-2 space-y-0 rounded-md border p-2.5 hover:bg-accent/50 transition-colors"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(role.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([
                                            ...field.value,
                                            role.id,
                                          ])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== role.id
                                            )
                                          )
                                    }}
                                    className="mt-0.5"
                                  />
                                </FormControl>
                                <div className="flex gap-3 space-y-0.5">
                                  <FormLabel className="font-medium text-sm cursor-pointer">
                                    {role.name}
                                  </FormLabel>
                                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                    <span className="shrink-0">·</span>
                                    <span className="shrink-0">
                                      {role.permissionCount} permissions
                                    </span>
                                    <span className="shrink-0">·</span>
                                    <span className="shrink-0">
                                      {role.userCount} users
                                    </span>
                                  </div>
                                </div>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                    </div>
                    <FormDescription className="mt-2">
                      Select one or more roles for this user
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Active Status */}
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-sm">Active Status</FormLabel>
                      <FormDescription>
                        Inactive users cannot log in to the system
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>

              <Button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
              >
                {submitting ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
