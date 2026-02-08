import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { meetingKeys } from "./meeting-keys"
import { api } from "@/lib/api-client"

import { MeetingLogResponse, MeetingPayload } from "../types/meeting-types"

export const useMeetings = () => {
  return useQuery({
    queryKey: meetingKeys.lists(),
    queryFn: async () => {
      const response = await api.get<MeetingLogResponse[]>("/meetinglogs")
      return response.data
    },
  })
}

export const useAddMeeting = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: MeetingPayload) => {
      const response = await api.post<any>("/meetinglogs", data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: meetingKeys.lists() })
    },
  })
}
export const useUpdateMeeting = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await api.put(`/meetinglogs/${id}`, data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: meetingKeys.lists() })
    },
  })
}
