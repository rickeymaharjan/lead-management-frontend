import { z } from "zod"

export const CreateMeetingLogSchema = z
  .object({
    title: z.string().min(1, "Please enter a meeting title"),
    clientId: z.string().min(1, "Please select a client"),
    contactId: z.string().min(1, "Please select a contact person"),
    description: z
      .string()
      .min(1, "Please enter meeting notes")
      .max(500, "Description cannot exceed 500 characters"),

    meetingType: z.enum(["single-day", "multi-day"]),

    startDate: z.date({
      message: "Please select a start date",
    }),

    startTime: z.string().optional(),
    duration: z.string().optional(),

    endDate: z
      .date({
        message: "Please select an end date",
      })
      .optional(),

    image: z
      .object({
        name: z.string(),
        data: z.string(),
        size: z.number(),
        type: z.string(),
      })
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.meetingType === "single-day") {
      if (!data.startTime) {
        ctx.addIssue({
          path: ["startTime"],
          message: "Please select a start time",
          code: "custom",
        })
      }

      if (!data.duration) {
        ctx.addIssue({
          path: ["duration"],
          message: "Please enter the meeting duration",
          code: "custom",
        })
      }
    }

    if (data.meetingType === "multi-day") {
      if (!data.endDate) {
        ctx.addIssue({
          path: ["endDate"],
          message: "Please select an end date for a multi-day meeting",
          code: "custom",
        })
      }
    }
  })

export const UpdateMeetingLogSchema = z.object({
  id: z.string().nonempty("Meeting ID is required"),
  title: z
    .string()
    .nonempty("Please enter a meeting title")
    .min(5, "Title must be at least 5 characters long"),
  description: z
    .string()
    .nonempty("Please enter meeting notes")
    .min(10, "Description must be at least 10 characters long")
    .max(500, "Description cannot exceed 500 characters"),
})

export type CreateMeetingLogInput = z.infer<typeof CreateMeetingLogSchema>
export type UpdateMeetingLogInput = z.infer<typeof UpdateMeetingLogSchema>
