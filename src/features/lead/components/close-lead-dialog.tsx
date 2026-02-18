"use client"

import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Check, X, Circle } from "lucide-react"
import { useClosingLeadStatus } from "../queries/lead-queries"
import { useCloseLead } from "../queries/lead-queries"

import { closeLeadSchema, CloseLeadInput } from "../types/lead-schemas"

interface CloseLeadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead: any
}

// Helper function to get icon and colors based on status name
const getStatusConfig = (statusName: string) => {
  const name = statusName.toLowerCase()

  if (name.includes("won")) {
    return {
      icon: Check,
      activeBg: "bg-green-100 border-green-300",
    }
  } else if (name.includes("lost")) {
    return {
      icon: X,
      activeBg: "bg-red-100 border-red-300",
    }
  } else {
    return {
      icon: Circle,
      activeBg: "bg-blue-100 border-blue-300",
    }
  }
}

export function CloseLeadDialog({
  open,
  onOpenChange,
  lead,
}: CloseLeadDialogProps) {
  const form = useForm<CloseLeadInput>({
    resolver: zodResolver(closeLeadSchema),
    defaultValues: {
      statusId: undefined as any,
      reason: "",
    },
  })

  const watchedStatus = form.watch("statusId")
  const watchedDescription = form.watch("reason")
  const isValid = !!watchedStatus && !!watchedDescription?.trim()

  const { data: closingStatuses } = useClosingLeadStatus()
  const { mutate: closeLead } = useCloseLead()

  async function onSubmit(data: CloseLeadInput) {
    const payload = {
      id: lead.id,
      ...data,
    }

    closeLead(payload, {
      onSuccess: () => {
        onOpenChange(false)
      },
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Close Lead</DialogTitle>
          <DialogDescription className="text-xs">
            Close "{lead.title}" and select an outcome
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="statusId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Outcome</FormLabel>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="grid grid-cols-3 gap-2"
                    >
                      {closingStatuses?.map((status) => {
                        const { icon: Icon, activeBg } = getStatusConfig(
                          status.name
                        )
                        const isSelected = field.value === status.id
                        return (
                          <Label
                            key={status.id}
                            htmlFor={status.id}
                            className={`flex cursor-pointer text-center flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 ${
                              isSelected
                                ? activeBg
                                : "bg-neutral-50 hover:bg-neutral-50 border-neutral-200 text-neutral-700"
                            }`}
                          >
                            <RadioGroupItem
                              value={status.id}
                              id={status.id}
                              className="sr-only "
                            />
                            <Icon className="h-5 w-5" />
                            <span className="text-xs font-semibold">
                              {status.name}
                            </span>
                            <span className="text-xs opacity-75">
                              {status.description}
                            </span>
                          </Label>
                        )
                      })}
                    </RadioGroup>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="reason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reason</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={
                          closingStatuses
                            ?.find((s) => s.id === watchedStatus)
                            ?.name.toLowerCase()
                            .includes("won")
                            ? "e.g., Client accepted proposal, contract signed"
                            : closingStatuses
                                ?.find((s) => s.id === watchedStatus)
                                ?.name.toLowerCase()
                                .includes("lost")
                            ? "e.g., Lost to competitor XYZ, budget constraints"
                            : "e.g., No longer a valid lead, contact unavailable"
                        }
                        className="resize-none min-h-24"
                        maxLength={500}
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-center justify-between pt-1">
                      <FormDescription>
                        Provide details about the outcome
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

            <DialogFooter className="w-full">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={form.formState.isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!isValid || form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Closing..." : "Close Lead"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
