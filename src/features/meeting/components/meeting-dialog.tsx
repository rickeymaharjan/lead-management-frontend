import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  UpdateMeetingLogSchema,
  UpdateMeetingLogInput,
} from "../types/meeting-schemas"

import { useUpdateMeeting } from "../queries/meeting-queries"
import { useEffect } from "react"
import { MeetingLogResponse } from "../types/meeting-types"
import { Textarea } from "@/components/ui/textarea"

interface AddDialogProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  meeting: MeetingLogResponse
}

export function AddMeetingDialog({
  isOpen,
  onOpenChange,
  meeting,
}: AddDialogProps) {
  const form = useForm<UpdateMeetingLogInput>({
    resolver: zodResolver(UpdateMeetingLogSchema),
    defaultValues: {
      title: "",
      description: "",
    },
    mode: "onSubmit",
  })

  const { mutate: updateMeeting, isPending: isUpdating } = useUpdateMeeting()

  const submitting = isUpdating

  // Prefill form when editing
  useEffect(() => {
    if (isOpen) {
      form.reset(
        meeting ?? {
          title: "",
          description: "",
        }
      )
    }
  }, [isOpen, meeting, form])

  async function onSubmit(data: UpdateMeetingLogInput) {
    updateMeeting(data, {
      onSuccess: () => {
        form.reset()
        onOpenChange(false)
      },
    })
  }

  const handleClose = () => {
    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Update Meeting</DialogTitle>
              <DialogDescription>
                Update meeting details. You can change the title and description
                of the meeting log.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1  gap-4 items-start">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="meeting Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="meeting@gmail.com"
                          {...field}
                          maxLength={500}
                        />
                      </FormControl>
                      <div className="flex items-center justify-between mt-1">
                        <FormDescription>
                          Provide a brief description of the meeting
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
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>

              <Button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
