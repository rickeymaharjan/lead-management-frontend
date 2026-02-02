import { z } from "zod"

const emailSchema = z.object({
  id: z.string().optional(),
  email: z.email("Invalid email address"),
  type: z.enum(["work", "primary", "other"]),
})

const phoneSchema = z.object({
  id: z.string().optional(),
  number: z
    .string()
    .regex(/^\d{9,10}$/, "Phone number must be either 9 or 10 digits"),
  type: z.enum(["work", "primary", "other"]),
})

export const createContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  emails: z.array(emailSchema).min(1, "At least one email is required"),
  phones: z.array(phoneSchema).min(1, "At least one phone number is required"),
  clientId: z.string().nonempty("Company is required"),
  designation: z.string().nonempty("Designation is required"),
})

export type CreateContactInput = z.infer<typeof createContactSchema>
