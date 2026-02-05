import { CreateContactInput } from "./contact-schemas"

export type Email = {
  id: string
  email: string
  type: "work" | "primary" | "other"
}

export type Phone = {
  id: string
  number: string
  type: "work" | "primary" | "other"
}

export type ContactResponse = {
  id: string
  name: string
  emails: Email[]
  phones: Phone[]
  clientId: string
  clientName: string
  address: string
  designation: string
  created: string
  createdBy: string
}

export type UpdateContactInput = Partial<CreateContactInput> & { id: string }
