import { z } from "zod"

export const createInteractionSchema = z.object({
  interactionMediumId: z.string().min(1, "Please select an interaction medium"),
  statusId: z.string().min(1, "Please select a status"),
  leadId: z.string().nonempty("Lead ID is required"),
  discussionPoints: z
    .string()
    .min(10, "Notes must be at least 10 characters")
    .max(200, "Notes cannot exceed 200 characters"),
  nextFollowUpDate: z.string().nonempty("Next follow-up date is required"),
})

export const createLeadSchema = z.object({
  title: z.string().min(1, "Lead title is required"),
  leadSourceId: z.string().min(1, "Lead source is required"),
  estimatedValue: z
    .string()
    .nonempty("Estimated value is required")
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: "Estimated value cannot be negative",
    }),
  description: z
    .string()
    .nonempty("Description is required")
    .min(5, "Description must be at least 5 characters")
    .max(200, "Description cannot exceed 200 characters"),
  clientId: z.string().min(1, "Company is required"),
  contactId: z.string().min(1, "Contact person is required"),
  priorityId: z.string().min(1, "Priority is required"),
})

export const closeLeadSchema = z.object({
  statusId: z.string().min(1, { message: "Status is required" }),
  reason: z
    .string()
    .trim()
    .min(5, { message: "Reason must be at least 5 characters" })
    .max(200, { message: "Reason must be under 200 characters" }),
})

export type CreateLeadInput = z.infer<typeof createLeadSchema>
export type CloseLeadInput = z.infer<typeof closeLeadSchema>
export type CreateInteractionInput = z.infer<typeof createInteractionSchema>
