export interface MeetingLogResponse {
  id: string

  title: string
  description: string

  client: string
  contact: string

  startDate: string
  startTime?: string
  duration?: string

  endDate?: string

  imageName?: string
  imageData?: string

  created: string
  updated: string
  createdBy: string
}

export interface MeetingPayload {
  title: string
  description: string

  clientId: string
  contactId: string

  startDate: string
  startTime?: string
  duration?: number

  endDate?: string

  imageName?: string
  imageData?: string
}
