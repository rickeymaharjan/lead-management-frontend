import { CreateLeadInput, CreateInteractionInput } from "./lead-schemas"

export type LeadResponse = {
  id: string
  title: string
  description: string
  estimatedValue: number
  contact: string
  client: string
  status: string
  leadSource: string
  priority: string
  followUpDate: string
  created: string
  lastInteractionDate: string
  isClosed: boolean
  createdBy: string
}

export type LeadDetailResponse = {
  id: string
  title: string
  description: string
  estimatedValue: number
  contactId: string
  contactName: string
  clientId: string
  clientName: string
  statusId: string
  status: string
  leadSourceId: string
  leadSource: string
  priorityId: string
  priority: string
  followUpDate: string
  created: string
  lastInteractionDate: string
  isClosed: boolean
}

export interface LeadWithInteractionsReponse {
  id: string
  title: string
  description: string
  estimatedValue: string
  created: string
  status: string
  priority: string
  followUps: FollowUp[]
  contact: Contact
  isClosed: boolean
}

interface Email {
  id: string
  email: string
  emailType: string
}

interface PhoneNumber {
  id: string
  phonetype: string
  phonenumber: string
}

interface Contact {
  id: string
  name: string
  emails: Email[]
  phones: PhoneNumber[]
  designation: string
}

export interface FollowUp {
  id: string
  status: string
  statusId: string
  loggedDate: string
  followUpDate: string
  discussionPoints: string
  interactionMedium: string
  interactionMediumId: string
  closingReason?: string
}

export type LeadDropdown = {
  id: string
  name: string
  description?: string
}

export type UpdateLeadInput = CreateLeadInput & {
  id: string
}

export type UpdateInteractionInput = CreateInteractionInput & {
  id: string
}
