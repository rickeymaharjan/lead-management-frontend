"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  Form,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Calendar, ArrowRight } from "lucide-react"

import {
  createInteractionSchema,
  CreateInteractionInput,
} from "../types/lead-schemas"
import {
  useAddInteraction,
  useInteractionMediums,
  useInteractionLeadStatus,
  useUpdateInteraction,
} from "../queries/lead-queries"
import { FollowUp, LeadDetailResponse, LeadResponse } from "../types/lead-types"

interface InteractionFormProps {
  lead: any | null
  interaction?: FollowUp | null
  onSuccess?: () => void
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function InteractionForm({
  lead,
  interaction,
  onSuccess,
  isOpen,
  onOpenChange,
}: InteractionFormProps) {
  const { mutate: addInteraction } = useAddInteraction()
  const { mutate: updateInteraction } = useUpdateInteraction()

  const isEditMode = !!interaction

  const form = useForm<CreateInteractionInput>({
    resolver: zodResolver(createInteractionSchema),
    defaultValues: {
      leadId: lead?.id || "",
      interactionMediumId: "",
      discussionPoints: "",
      nextFollowUpDate: "",
      statusId: "",
    },
  })

  const { data: leadStatuses } = useInteractionLeadStatus()
  const { data: interactionMediums } = useInteractionMediums()

  // Prefill form when editing
  useEffect(() => {
    if (interaction && isOpen && lead) {
      form.reset({
        leadId: lead.id,
        interactionMediumId: interaction.interactionMediumId || "",
        discussionPoints: interaction.discussionPoints || "",
        nextFollowUpDate: interaction.followUpDate
          ? new Date(interaction.followUpDate).toISOString().split("T")[0]
          : "",
        statusId: interaction.statusId || lead.statusId || "",
      })
    } else if (!interaction && isOpen && lead) {
      form.reset({
        leadId: lead.id,
        interactionMediumId: "",
        discussionPoints: "",
        nextFollowUpDate: "",
        statusId: "",
      })
    }
  }, [interaction, isOpen, lead?.id, lead?.statusId, form])

  const selectedStatusId = form.watch("statusId")
  const currentStatus = lead?.status
  const newStatus = leadStatuses?.find((s) => s.id === selectedStatusId)
  const isStatusChanging =
    selectedStatusId && selectedStatusId !== lead?.statusId

  async function onSubmit(data: CreateInteractionInput) {
    if (!lead) return

    if (isEditMode) {
      updateInteraction({ id: interaction.id, ...data })
    } else {
      addInteraction(data)
    }
    form.reset()
    onOpenChange(false)
    onSuccess?.()
  }

  // Don't render the dialog if no lead is selected
  if (!lead) {
    return null
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? "Edit" : "Log"} Interaction for {lead?.title}
          </DialogTitle>
          <DialogDescription>
            {isEditMode
              ? "Update your engagement record with this lead"
              : "Record your engagement with this lead"}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-6 py-4">
              <FormField
                control={form.control}
                name="interactionMediumId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interaction Type</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl className="w-full">
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="">
                        {interactionMediums?.map((medium) => (
                          <SelectItem key={medium.id} value={medium.id}>
                            {medium.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Type of interaction with the lead
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="discussionPoints"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interaction Notes</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What did you discuss? Key takeaways? Next steps?"
                        className="resize-none"
                        {...field}
                        rows={4}
                      />
                    </FormControl>
                    <div className="flex items-center justify-between pt-1">
                      <FormDescription>
                        Be specific about the conversation and outcomes
                      </FormDescription>
                      <span className="text-xs text-muted-foreground">
                        {field.value?.length || 0}/200
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nextFollowUpDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Schedule Follow-up</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <Input type="date" {...field} />
                      </div>
                    </FormControl>
                    <FormDescription>
                      When should you follow up with this lead?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="statusId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Update Status</FormLabel>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
                      {currentStatus && !isEditMode && (
                        <div className="rounded-lg border bg-muted/40 px-3 py-2 ">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-muted-foreground">
                              Current:
                            </span>
                            <span className="font-medium">{currentStatus}</span>
                            {isStatusChanging && (
                              <>
                                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="font-medium text-primary">
                                  {newStatus?.name}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      )}

                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <FormControl className="w-full">
                          <SelectTrigger
                            className={`${isEditMode ? "md:col-span-2" : ""}`}
                          >
                            <SelectValue placeholder="Select new status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="">
                          {leadStatuses?.map((status) => (
                            <SelectItem key={status.id} value={status.id}>
                              {status.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <FormDescription>
                      Update the lead status if this interaction changed
                      anything — otherwise, you can keep it the same.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                {isEditMode ? "Update" : "Log"} Interaction
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
