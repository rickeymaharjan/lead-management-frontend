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
import { createClientSchema, CreateClientInput } from "../types/client-schemas"

import { useAddClient, useUpdateClient } from "../queries/client-queries"
import { useEffect } from "react"
import { ClientResponse } from "../types/client-types"

interface AddDialogProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  client?: ClientResponse | null
  onSuccess?: (client: ClientResponse) => void
}

export function AddClientDialog({
  isOpen,
  onOpenChange,
  client,
  onSuccess,
}: AddDialogProps) {
  const isEditMode = !!client

  const form = useForm<CreateClientInput>({
    resolver: zodResolver(createClientSchema),
    defaultValues: {
      name: "",
      email: "",
      contactNumber: "",
      address: "",
    },
    mode: "onSubmit",
  })

  const { mutate: addclient, isPending: isAdding } = useAddClient()
  const { mutate: updateclient, isPending: isUpdating } = useUpdateClient()

  const submitting = isAdding || isUpdating

  // Prefill form when editing
  useEffect(() => {
    if (isOpen) {
      form.reset(
        client ?? {
          name: "",
          email: "",
          contactNumber: "",
          address: "",
        }
      )
    }
  }, [isOpen, client, form])

  async function onSubmit(data: CreateClientInput) {
    if (isEditMode && client) {
      updateclient(
        { id: client.id, ...data },
        {
          onSuccess: () => {
            form.reset()
            onOpenChange(false)
          },
        }
      )
    } else {
      addclient(data, {
        onSuccess: (createdClient) => {
          onSuccess?.(createdClient.data)
          form.reset()
          onOpenChange(false)
        },
      })
    }
  }

  const handleClose = () => {
    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>
                {isEditMode ? "Edit Client" : "Add Client"}
              </DialogTitle>
              <DialogDescription>
                {isEditMode
                  ? "Update the client details. Click save when you're done."
                  : "Add a new client to the system. Click save when you're done."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="client Inc." {...field} />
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
                        <Input placeholder="client@gmail.com" {...field} />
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
