import z from "zod"

export const createClientSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Invalid email address"),
  contactNumber: z
    .string()
    .regex(/^\d{10}$/, "Contact number must be 10 digits"),
  address: z
    .string()
    .nonempty("Address is required")
    .min(5, "Address must be at least 5 characters long"),
})

export type CreateClientInput = z.infer<typeof createClientSchema>
