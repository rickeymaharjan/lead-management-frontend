"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { ArrowLeft, Loader2, Plus } from "lucide-react"

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

import {
  useLeadPriorities,
  useLeadSources,
  useUpdateLead,
  useAddLead,
} from "@/features/lead/queries/lead-queries"
import {
  useClientById,
  useClients,
} from "@/features/client/queries/client-queries"

import {
  createLeadSchema,
  CreateLeadInput,
} from "@/features/lead/types/lead-schemas"
import { LeadDetailResponse } from "../types/lead-types"
import { useRouter } from "next/navigation"
import { AddClientDialog } from "@/features/client/components/add-client-dialog"
import { ClientResponse } from "@/features/client/types/client-types"
import { AddContactDialog } from "@/features/contact/components/add-contact-dialog"
import TutorialTooltip from "@/components/TutorialTooltip"

type LeadFormProps = {
  lead?: LeadDetailResponse
}

export default function LeadForm({ lead }: LeadFormProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [contactClientId, setContactClientId] = useState<string | null>(null)
  const [isAddContactDialogOpen, setIsAddContactDialogOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<ClientResponse | null>(
    null
  )

  const isEditMode = Boolean(lead)
  const router = useRouter()

  const form = useForm<CreateLeadInput>({
    resolver: zodResolver(createLeadSchema),
    defaultValues: {
      title: "",
      leadSourceId: "",
      estimatedValue: "",
      description: "",
      clientId: "",
      contactId: "",
      priorityId: "",
    },
  })

  const { mutate: addLead, isPending: adding } = useAddLead()
  const { mutate: updateLead, isPending: updating } = useUpdateLead()

  const isSubmitting = adding || updating

  const onSubmit = (data: CreateLeadInput) => {
    const payload = {
      ...data,
    }

    if (isEditMode && lead?.id) {
      updateLead(
        { id: lead.id, ...payload },
        {
          onSuccess: () => {
            router.back()
          },
        }
      )
    } else {
      addLead(payload, {
        onSuccess: () => {
          router.back()
        },
      })
    }
  }

  const handleClientCreated = (client: ClientResponse) => {
    setContactClientId(client.id)
    setIsAddDialogOpen(false)
    setIsAddContactDialogOpen(true)
  }

  const { data: clients, isLoading: clientsLoading } = useClients()
  const { data: clientDetails, isLoading: clientDetailsLoading } =
    useClientById(form.watch("clientId"))

  const contacts =
    clientDetails?.contacts?.map((contact) => ({
      id: contact.id,
      name: `${contact.name} - ${contact.designation}`,
    })) ?? []

  const { data: leadSources, isLoading: sourcesLoading } = useLeadSources()
  const { data: leadPrioritiesData, isLoading: prioritesLoading } =
    useLeadPriorities()

  const leadPriorites = leadPrioritiesData?.sort((a, b) => {
    const order = { High: 1, Medium: 2, Low: 3 }
    return (
      order[a.name as keyof typeof order] - order[b.name as keyof typeof order]
    )
  })

  // Only set default priority on create mode (not when editing)
  useEffect(() => {
    if (isEditMode || !leadPriorites || form.getValues("priorityId")) return

    const medium = leadPriorites.find((p) => p.name === "Medium")
    if (medium) {
      form.setValue("priorityId", medium.id.toString())
    }
  }, [leadPriorites, isEditMode, form])

  useEffect(() => {
    if (!lead?.id) return
    if (!leadSources || !leadPriorites || !clients) return

    form.reset({
      title: lead.title,
      leadSourceId: lead.leadSourceId?.toString() || "",
      estimatedValue: lead.estimatedValue?.toString() || "",
      description: lead.description ?? "",
      clientId: lead.clientId?.toString() || "",
      contactId: "",
      priorityId: lead.priorityId?.toString() || "",
    })
  }, [lead?.id, leadSources, leadPriorites, clients, form])

  useEffect(() => {
    if (!lead?.contactId || !lead?.id) return
    if (clientDetailsLoading) return
    if (contacts.length === 0) return

    const contactExists = contacts.some(
      (c) => c.id.toString() === lead.contactId?.toString()
    )

    if (contactExists) {
      form.setValue("contactId", lead.contactId.toString())
    }
  }, [contacts, lead?.contactId, lead?.id, clientDetailsLoading, form])

  return (
    <div className="min-h-screen bg-white ">
      <div className="bg-white p-6">
        <div className="">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft />
            </Button>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                {isEditMode ? "Edit Lead" : "Create New Lead"}
              </h1>
              <p className="text-sm text-muted-foreground mt">
                {isEditMode
                  ? "Update the details of this lead."
                  : "Fill in the details to create a new lead."}
              </p>
            </div>
          </div>
          <Separator className="my-6 mb-8" />

          <Form {...form}>
            {/* <form onSubmit={form.handleSubmit(onSubmit)}> */}
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:px-8">
              <div>
                <h2 className="font-semibold text-foreground">Lead Details</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Add information about this opportunity.
                </p>
              </div>
              <div className="sm:max-w-3xl md:col-span-2">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
                  <div className="col-span-full">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem className="gap-2">
                          <FormLabel htmlFor="lead-title">Lead Title</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              id="lead-title"
                              placeholder="E.g., Website Redesign Project"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="col-span-full sm:col-span-3">
                    <FormField
                      control={form.control}
                      name="leadSourceId"
                      render={({ field }) => (
                        <FormItem className="gap-2">
                          <FormLabel htmlFor="lead-source">
                            Lead source
                          </FormLabel>
                          <FormControl>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <SelectTrigger
                                id="lead-source"
                                className="w-full"
                              >
                                <SelectValue placeholder={"Select source"} />
                              </SelectTrigger>
                              <SelectContent>
                                {sourcesLoading ? (
                                  <SelectItem value="loading" disabled>
                                    Loading...
                                  </SelectItem>
                                ) : (
                                  leadSources?.map((source) => (
                                    <SelectItem
                                      key={source.id}
                                      value={source.id.toString()}
                                    >
                                      {source.name}
                                    </SelectItem>
                                  ))
                                )}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="col-span-full sm:col-span-3">
                    <FormField
                      control={form.control}
                      name="estimatedValue"
                      render={({ field }) => (
                        <FormItem className="gap-2">
                          <FormLabel htmlFor="estimated-value">
                            Estimated Value (NPR)
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              id="estimated-value"
                              placeholder="50000"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Estimated deal value (Enter 0 if not known)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="col-span-full">
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem className="gap-2">
                          <FormLabel htmlFor="lead-description">
                            Description
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              id="lead-description"
                              rows={6}
                              maxLength={500}
                              placeholder="Describe the opportunity, customer needs, or any relevant details..."
                              {...field}
                            />
                          </FormControl>
                          <div className="flex items-center justify-between pt-1">
                            <FormDescription>
                              Provide details about this lead opportunity
                            </FormDescription>
                            <span
                              className={`text-xs ${
                                field.value.length >= 500
                                  ? "text-red-500"
                                  : "text-muted-foreground"
                              }`}
                            >
                              {field.value.length}/500
                            </span>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:px-8">
              <div>
                <h2 className="font-semibold text-foreground">
                  Contact Information
                </h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Select the company and contact person for this lead.
                </p>
              </div>
              <div className="sm:max-w-3xl md:col-span-2">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
                  <div className="col-span-full sm:col-span-3">
                    <div
                      className={`flex gap-2 w-full ${
                        form.formState.errors.clientId
                          ? "items-center"
                          : "items-end"
                      }`}
                    >
                      <FormField
                        control={form.control}
                        name="clientId"
                        render={({ field }) => (
                          <FormItem className="gap-2 w-full">
                            <FormLabel htmlFor="client">Client</FormLabel>
                            <FormControl>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                              >
                                <SelectTrigger id="client" className="w-full">
                                  <SelectValue placeholder="Select Client" />
                                </SelectTrigger>
                                <SelectContent>
                                  {clientsLoading ? (
                                    <SelectItem value="loading" disabled>
                                      Loading...
                                    </SelectItem>
                                  ) : (
                                    clients?.map((client) => (
                                      <SelectItem
                                        key={client.id}
                                        value={client.id.toString()}
                                      >
                                        {client.name}
                                      </SelectItem>
                                    ))
                                  )}
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <TutorialTooltip
                        variant="steps"
                        title="Add a new client"
                        description="Adding a new client will also promt you to add a contact person for that client."
                        steps={[
                          "Fill in the client details",
                          "Save the client",
                          "Create contact person for the client",
                        ]}
                        side="bottom"
                      >
                        <Button
                          variant={"outline"}
                          onClick={() => {
                            setIsAddDialogOpen(true)
                            setSelectedClient(null)
                          }}
                        >
                          <Plus />
                        </Button>
                      </TutorialTooltip>
                    </div>
                  </div>

                  <div className="col-span-full sm:col-span-3">
                    <div
                      className={`flex gap-2 w-full ${
                        form.formState.errors.contactId
                          ? "items-center"
                          : "items-end"
                      }`}
                    >
                      <FormField
                        control={form.control}
                        name="contactId"
                        render={({ field }) => (
                          <FormItem className="gap-2 flex-1">
                            <FormLabel htmlFor="contact-person">
                              Contact Person
                            </FormLabel>
                            <FormControl>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                                disabled={
                                  !form.watch("clientId") ||
                                  clientDetailsLoading
                                }
                              >
                                <SelectTrigger
                                  id="contact-person"
                                  className=" w-full"
                                >
                                  <SelectValue placeholder="Select Contact Person" />
                                </SelectTrigger>
                                <SelectContent>
                                  {clientDetailsLoading ? (
                                    <SelectItem value="loading" disabled>
                                      Loading...
                                    </SelectItem>
                                  ) : (
                                    contacts?.map((contact) => (
                                      <SelectItem
                                        key={contact.id}
                                        value={contact.id}
                                      >
                                        {contact.name}
                                      </SelectItem>
                                    ))
                                  )}
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <TutorialTooltip
                        variant="detailed"
                        title="Add a new contact person"
                        description="You will be prompted to select a client for the contact person. Fill in the necessary details and save to add the contact."
                        side="bottom"
                      >
                        <Button
                          variant={"outline"}
                          onClick={() => {
                            setIsAddContactDialogOpen(true)
                          }}
                        >
                          <Plus />
                        </Button>
                      </TutorialTooltip>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:px-8">
              <div>
                <h2 className="font-semibold text-foreground">
                  Priority & Status
                </h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Set the priority level for this lead.
                </p>
              </div>
              <div className="sm:max-w-3xl md:col-span-2">
                <FormField
                  control={form.control}
                  name="priorityId"
                  render={({ field }) => (
                    <FormItem className="gap-0">
                      <FormLabel className="text-sm font-medium text-foreground">
                        Priority level
                      </FormLabel>
                      <p className="text-sm leading-6 text-muted-foreground">
                        Set the priority level for this lead.
                      </p>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="mt-6 text-sm"
                          disabled={prioritesLoading}
                        >
                          {prioritesLoading ? (
                            <>
                              <div className="flex items-center gap-x-3">
                                <RadioGroupItem
                                  id="priority-high"
                                  value="high"
                                  aria-describedby="priority-description"
                                />
                                <label
                                  htmlFor="priority-high"
                                  className="font-normal"
                                >
                                  High - Priority is high
                                </label>
                              </div>
                              <div className="flex items-center gap-x-3">
                                <RadioGroupItem
                                  id="priority-medium"
                                  value="medium"
                                  aria-describedby="priority-description"
                                />
                                <label
                                  htmlFor="priority-medium"
                                  className="font-normal"
                                >
                                  Medium - Standard follow-up
                                </label>
                              </div>
                              <div className="flex items-center gap-x-3">
                                <RadioGroupItem
                                  id="priority-low"
                                  value="low"
                                  aria-describedby="priority-description"
                                />
                                <label
                                  htmlFor="priority-low"
                                  className="font-normal"
                                >
                                  Low - Long-term opportunity
                                </label>
                              </div>
                            </>
                          ) : (
                            leadPriorites?.map((priority) => (
                              <div
                                key={priority.id}
                                className="flex items-center gap-x-3"
                              >
                                <RadioGroupItem
                                  id={`priority-${priority.id}`}
                                  value={priority.id.toString()}
                                  aria-describedby="priority-description"
                                />
                                <label
                                  htmlFor={`priority-${priority.id}`}
                                  className="font-normal"
                                >
                                  {priority.name} - {priority.description}
                                </label>
                              </div>
                            ))
                          )}
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator className="my-8" />

            <div className="flex items-center justify-end space-x-4">
              <Button
                type="button"
                variant="outline"
                className="whitespace-nowrap"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="whitespace-nowrap"
                disabled={isSubmitting}
                onClick={form.handleSubmit(onSubmit)}
              >
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isEditMode ? "Update Lead" : "Create Lead"}
              </Button>
            </div>
            {/* </form> */}
          </Form>
        </div>
      </div>

      {/* Modals */}
      <AddClientDialog
        isOpen={isAddDialogOpen}
        onOpenChange={(open) => {
          setIsAddDialogOpen(open)
          if (!open) {
            setSelectedClient(null)
          }
        }}
        client={selectedClient || null}
        onSuccess={handleClientCreated}
      />

      <AddContactDialog
        isOpen={isAddContactDialogOpen}
        onClose={() => {
          setIsAddContactDialogOpen(false)
          setContactClientId(null)
        }}
        preSelectedClientId={contactClientId || ""}
      />
    </div>
  )
}
