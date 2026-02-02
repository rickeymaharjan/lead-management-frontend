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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  createComanySchema,
  CreateCompanyInput,
} from "../types/company-schemas"

import { useAddCompany, useUpdateCompany } from "../queries/company-queries"
import { useEffect } from "react"
import { CompanyResponse } from "../types/company-types"

interface AddDialogProps {
  isOpen: boolean
  onClose: () => void
  company?: CompanyResponse | null
}

export function AddCompanyDialog({ isOpen, onClose, company }: AddDialogProps) {
  const isEditMode = !!company

  const form = useForm<CreateCompanyInput>({
    resolver: zodResolver(createComanySchema),
    defaultValues: {
      name: "",
      email: "",
      contactNumber: "",
      address: "",
    },
    mode: "onSubmit",
  })

  const { mutate: addCompany, isPending: isAdding } = useAddCompany()
  const { mutate: updateCompany, isPending: isUpdating } = useUpdateCompany()

  const submitting = isAdding || isUpdating

  // Prefill form when editing
  useEffect(() => {
    if (isOpen) {
      form.reset(
        company ?? {
          name: "",
          email: "",
          contactNumber: "",
          address: "",
        }
      )
    }
  }, [isOpen, company, form])

  async function onSubmit(data: CreateCompanyInput) {
    if (isEditMode && company) {
      updateCompany(
        { id: company.id, ...data },
        {
          onSuccess: () => {
            form.reset()
            onClose()
          },
        }
      )
    } else {
      addCompany(data, {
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
                {isEditMode ? "Edit Company" : "Add Company"}
              </DialogTitle>
              <DialogDescription>
                {isEditMode
                  ? "Update the company details. Click save when you're done."
                  : "Add a new company to the system. Click save when you're done."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Company Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email </FormLabel>
                      <FormControl>
                        <Input placeholder="company@gmail.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Contact Number */}
              <FormField
                control={form.control}
                name="contactNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Number</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter contact number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Address */}
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Kathmandu" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
