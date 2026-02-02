"use client"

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { Trash2, Plus } from "lucide-react"
import { useClients } from "@/features/client/queries/client-queries"
import { useAddContact, useUpdateContact } from "../queries/contact-queries"

import {
  createContactSchema,
  CreateContactInput,
} from "../types/contact-schemas"
import { ContactResponse } from "../types/contact-types"

interface AddDialogProps {
  isOpen: boolean
  onClose: () => void
  contact?: ContactResponse | null
  preSelectedClientId?: string
}
export function AddContactDialog({
  isOpen,
  onClose,
  contact,
  preSelectedClientId,
}: AddDialogProps) {
  const isEditMode = !!contact

  const form = useForm<CreateContactInput>({
    resolver: zodResolver(createContactSchema),
    defaultValues: {
      name: "",
      emails: [{ id: "", email: "", type: "primary" }],
      phones: [{ id: "", number: "", type: "primary" }],
      designation: "",
      clientId: "",
    },
    mode: "onSubmit",
  })

  const {
    fields: emailFields,
    append: appendEmail,
    remove: removeEmail,
  } = useFieldArray({
    control: form.control,
    name: "emails",
  })

  const {
    fields: phoneFields,
    append: appendPhone,
    remove: removePhone,
  } = useFieldArray({
    control: form.control,
    name: "phones",
  })

  const { data } = useClients()
  const { mutate: addContact, isPending: isAdding } = useAddContact()
  const { mutate: updateContact, isPending: isUpdating } = useUpdateContact()
  const submitting = isAdding || isUpdating
  const clients = data || []

  // Prefill form when editing
  useEffect(() => {
    if (isOpen) {
      form.reset({
        name: contact?.name || "",
        emails: contact?.emails || [{ email: "", type: "primary" }],
        phones: contact?.phones || [{ number: "", type: "primary" }],
        designation: contact?.designation || "",
        clientId: preSelectedClientId || contact?.clientId || "",
      })
    }
  }, [isOpen, contact, form, preSelectedClientId])

  async function onSubmit(data: CreateContactInput) {
    if (isEditMode && contact) {
      updateContact(
        { id: contact.id, ...data },
        {
          onSuccess: () => {
            form.reset()
            onClose()
          },
        }
      )
    } else {
      addContact(data, {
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
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <Form {...form}>
          <div onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>
                {isEditMode ? "Edit Contact Person" : "Add Contact Person"}
              </DialogTitle>
              <DialogDescription>
                {isEditMode
                  ? "Update the contact details. Click save when you're done."
                  : "Add a new contact to an existing client. Click save when you're done."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              {/* Client */}
              <FormField
                control={form.control}
                name="clientId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Client</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={!!preSelectedClientId}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a client" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {clients.map((client) => (
                          <SelectItem key={client.id} value={client.id}>
                            {client.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Person</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Designation */}
                <FormField
                  control={form.control}
                  name="designation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Designation</FormLabel>
                      <FormControl>
                        <Input placeholder="CTO, CEO" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Phone Numbers */}
              <div>
                <FormLabel
                  className={`mb-2 block ${
                    form.formState.errors.phones && "text-destructive"
                  }`}
                >
                  Phone Numbers
                </FormLabel>
                <div className="rounded-md border overflow-hidden">
                  {phoneFields.map((field, index) => (
                    <div key={field.id} className="flex items-center ">
                      <FormField
                        control={form.control}
                        name={`phones.${index}.type`}
                        render={({ field }) => (
                          <FormItem
                            className={`w-28 border-r ${
                              form.formState.errors.phones?.[index]?.number
                                ?.message && "border-destructive"
                            }`}
                          >
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="border-0 rounded-none focus:ring-0 w-full">
                                  <SelectValue placeholder="Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="primary">Primary</SelectItem>
                                <SelectItem value="work">Work</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="sr-only" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`phones.${index}.number`}
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input
                                placeholder="Enter phone number"
                                className={`border-0 rounded-none focus-visible:ring-0
                                            ${
                                              form.formState.errors.phones?.[
                                                index
                                              ]?.number?.message
                                                ? "text-destructive placeholder:text-destructive"
                                                : "placeholder:text-muted-foreground"
                                            }
                                          `}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="sr-only" />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removePhone(index)}
                        disabled={phoneFields.length === 1}
                        className="h-10 w-10 shrink-0"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      appendPhone({ number: "", type: "other", id: "" })
                    }
                    className="w-full px-3 py-2 text-sm text-left text-muted-foreground hover:bg-muted/50"
                  >
                    + Add phone number
                  </button>
                </div>
              </div>

              {/* Email Addresses */}
              <div>
                <FormLabel
                  className={`mb-2 block ${
                    form.formState.errors.emails && "text-destructive"
                  }`}
                >
                  Email Addresses
                </FormLabel>
                <div className="rounded-md border overflow-hidden">
                  {emailFields.map((field, index) => (
                    <div key={field.id} className="flex items-center">
                      <FormField
                        control={form.control}
                        name={`emails.${index}.type`}
                        render={({ field }) => (
                          <FormItem
                            className={`w-28 border-r ${
                              form.formState.errors.emails?.[index]?.email
                                ?.message && "border-destructive"
                            }`}
                          >
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="border-0 rounded-none focus:ring-0 w-full">
                                  <SelectValue placeholder="Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="primary">Primary</SelectItem>
                                <SelectItem value="work">Work</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="sr-only" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`emails.${index}.email`}
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input
                                placeholder="email@example.com"
                                className={`border-0 rounded-none focus-visible:ring-0
                                  ${
                                    form.formState.errors.emails?.[index]?.email
                                      ?.message
                                      ? "text-destructive placeholder:text-destructive"
                                      : "placeholder:text-muted-foreground"
                                  }
                                `}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="sr-only" />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeEmail(index)}
                        disabled={emailFields.length === 1}
                        className="h-10 w-10 shrink-0"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      appendEmail({ email: "", type: "other", id: "" })
                    }
                    className="w-full px-3 py-2 text-sm text-left text-muted-foreground hover:bg-muted"
                  >
                    + Add email address
                  </button>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>

              <Button
                type="button"
                onClick={form.handleSubmit(onSubmit)}
                disabled={submitting}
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
