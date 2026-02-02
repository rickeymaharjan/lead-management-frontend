import { CreateClientInput } from "./client-schemas"

export type ClientResponse = {
  id: string
  name: string
  address: string
  contactNumber: string
  email: string
  created: Date
}

export interface ClientDetailResponse {
  id: string
  name: string
  email: string
  address: string
  contactNumber: string
  contacts: Contact[]
}

export interface Contact {
  id: string
  name: string
  designation: string
  emails: ContactEmail[]
  phones: ContactPhone[]
}

export interface ContactEmail {
  id: string
  type: "primary" | "work" | "other" | string
  email: string
}

export interface ContactPhone {
  id: string
  type: "primary" | "work" | "other" | string
  number: string
}

export interface UpdateClientInput extends Partial<CreateClientInput> {
  id: string
}
