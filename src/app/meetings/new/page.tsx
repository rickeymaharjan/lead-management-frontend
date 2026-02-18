"use client"

import React, { use } from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Upload, X, CalendarIcon, ArrowLeft, Plus } from "lucide-react"
import { format } from "date-fns"

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

import { useRouter } from "next/navigation"
import {
  useClientById,
  useClients,
} from "@/features/client/queries/client-queries"
import { uploadImage, ImageUploadResult } from "@/lib/image-uploader"

import {
  CreateMeetingLogInput,
  CreateMeetingLogSchema,
} from "@/features/meeting/types/meeting-schemas"
import { useAddMeeting } from "@/features/meeting/queries/meeting-queries"
import TutorialTooltip from "@/components/TutorialTooltip"
import { ClientResponse } from "@/features/client/types/client-types"
import { AddClientDialog } from "@/features/client/components/add-client-dialog"
import { AddContactDialog } from "@/features/contact/components/add-contact-dialog"

export default function MeetingLogForm() {
  const [uploadedImage, setUploadedImage] = useState<ImageUploadResult | null>(
    null
  )
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [contactClientId, setContactClientId] = useState<string | null>(null)
  const [isAddContactDialogOpen, setIsAddContactDialogOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<ClientResponse | null>(
    null
  )

  const { mutate: addMeeting, isPending } = useAddMeeting()

  const router = useRouter()

  const form = useForm<CreateMeetingLogInput>({
    resolver: zodResolver(CreateMeetingLogSchema),
    defaultValues: {
      title: "",
      clientId: "",
      contactId: "",
      meetingType: "single-day",
      startTime: "",
      duration: "",
      description: "",
      image: undefined,
    },
  })

  const handleClientCreated = (client: ClientResponse) => {
    setContactClientId(client.id)
    setIsAddDialogOpen(false)
    setIsAddContactDialogOpen(true)
  }

  const { data: clients, isLoading: clientsLoading } = useClients()
  const { data: clientDetails, isLoading: clientDetailsLoading } =
    useClientById(form.watch("clientId"))

  const contacts =
    clientDetails?.contacts?.map((contact) => ({
      id: contact.id,
      name: `${contact.name} - ${contact.designation}`,
    })) ?? []

  const meetingType = form.watch("meetingType")

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const result = await uploadImage(file, {
        onError: (error) => {
          alert(error)
        },
      })

      setUploadedImage(result)
      form.setValue("image", result)
    } catch (error) {
      console.error("Error uploading image:", error)
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
    form.setValue("image", undefined)
  }

  const onSubmit = (data: CreateMeetingLogInput) => {
    const { image, meetingType, ...rest } = data
    const submissionData = {
      ...rest,
      duration: Number(data.duration) || undefined,
      imageData: image?.data,
      imageName: image?.name,
      startDate: format(data.startDate, "yyyy-MM-dd"),
      endDate: data.endDate ? format(data.endDate, "yyyy-MM-dd") : undefined,
    }
    console.log("Submitting data:", submissionData)
    addMeeting(submissionData, {
      onSuccess: () => {
        router.push("/meetings")
      },
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-background p-6">
        <div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft />
            </Button>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                Log Meeting
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Record details about your meeting with a client.
              </p>
            </div>
          </div>
          <Separator className="my-6" />

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              {/* Meeting details Section */}
              <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:px-8">
                <div>
                  <h2 className="font-semibold text-foreground">
                    Meeting Details
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Add title and notes for the meeting.
                  </p>
                </div>
                <div className="sm:max-w-3xl md:col-span-2 grid grid-cols-1 gap-4">
                  <div className="col-span-full">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem className="gap-2">
                          <FormLabel htmlFor="lead-title">
                            Meeting Title
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              id="lead-title"
                              placeholder="E.g., Project Discussion with ABC Corp"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="notes">Notes</FormLabel>
                        <FormControl>
                          <Textarea
                            id="description"
                            rows={4}
                            placeholder="Add any meeting notes, action items, or follow-up details..."
                            className="min-h-30"
                            maxLength={500}
                            {...field}
                          />
                        </FormControl>
                        <div className="flex items-center justify-between pt-1">
                          <FormDescription>
                            Provide details about this meeting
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

              <Separator className="my-8" />

              {/* Meeting Participants Section */}
              <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:px-8">
                <div>
                  <h2 className="font-semibold text-foreground">
                    Meeting Participants
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Select the client and contact person for this meeting.
                  </p>
                </div>
                <div className="sm:max-w-3xl md:col-span-2">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
                    <div className="col-span-full sm:col-span-3">
                      <div
                        className={`flex gap-2 w-full ${
                          form.formState.errors.clientId
                            ? "items-center"
                            : "items-end"
                        }`}
                      >
                        <FormField
                          control={form.control}
                          name="clientId"
                          render={({ field }) => (
                            <FormItem className="gap-2 w-full">
                              <FormLabel htmlFor="client">Client</FormLabel>
                              <FormControl>
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                >
                                  <SelectTrigger id="client" className="w-full">
                                    <SelectValue placeholder="Select Client" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {clientsLoading ? (
                                      <SelectItem value="loading" disabled>
                                        Loading...
                                      </SelectItem>
                                    ) : (
                                      clients?.map((client) => (
                                        <SelectItem
                                          key={client.id}
                                          value={client.id.toString()}
                                        >
                                          {client.name}
                                        </SelectItem>
                                      ))
                                    )}
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <TutorialTooltip
                          variant="steps"
                          title="Add a new client"
                          description="Adding a new client will also promt you to add a contact person for that client."
                          steps={[
                            "Fill in the client details",
                            "Save the client",
                            "Create contact person for the client",
                          ]}
                          side="bottom"
                        >
                          <Button
                            variant={"outline"}
                            type="button"
                            onClick={() => {
                              setIsAddDialogOpen(true)
                              setSelectedClient(null)
                            }}
                          >
                            <Plus />
                          </Button>
                        </TutorialTooltip>
                      </div>
                    </div>

                    <div className="col-span-full sm:col-span-3">
                      <div
                        className={`flex gap-2 w-full ${
                          form.formState.errors.contactId
                            ? "items-center"
                            : "items-end"
                        }`}
                      >
                        <FormField
                          control={form.control}
                          name="contactId"
                          render={({ field }) => (
                            <FormItem className="gap-2 flex-1">
                              <FormLabel htmlFor="contact-person">
                                Contact Person
                              </FormLabel>
                              <FormControl>
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                  disabled={
                                    !form.watch("clientId") ||
                                    clientDetailsLoading
                                  }
                                >
                                  <SelectTrigger
                                    id="contact-person"
                                    className=" w-full"
                                  >
                                    <SelectValue placeholder="Select Contact Person" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {clientDetailsLoading ? (
                                      <SelectItem value="loading" disabled>
                                        Loading...
                                      </SelectItem>
                                    ) : (
                                      contacts?.map((contact) => (
                                        <SelectItem
                                          key={contact.id}
                                          value={contact.id}
                                        >
                                          {contact.name}
                                        </SelectItem>
                                      ))
                                    )}
                                  </SelectContent>
                                </Select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <TutorialTooltip
                          variant="detailed"
                          title="Add a new contact person"
                          description="You will be prompted to select a client for the contact person. Fill in the necessary details and save to add the contact."
                          side="bottom"
                        >
                          <Button
                            variant={"outline"}
                            type="button"
                            onClick={() => {
                              setIsAddContactDialogOpen(true)
                            }}
                          >
                            <Plus />
                          </Button>
                        </TutorialTooltip>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Meeting Date & Time Section */}
              <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:px-8">
                <div>
                  <h2 className="font-semibold text-foreground">
                    Meeting Schedule
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Specify the date and duration of the meeting.
                  </p>
                </div>
                <div className="sm:max-w-3xl md:col-span-2">
                  <div className="space-y-6">
                    {/* Meeting Type Selection */}
                    <FormField
                      control={form.control}
                      name="meetingType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Meeting Type</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={(value) => {
                                field.onChange(value)
                                form.setValue("endDate", undefined)
                                form.setValue("startTime", "")
                                form.setValue("duration", "")
                              }}
                              value={field.value}
                              className="flex gap-6 mt-3"
                            >
                              <div className="flex items-center gap-2">
                                <RadioGroupItem
                                  value="single-day"
                                  id="single-day"
                                />
                                <FormLabel
                                  htmlFor="single-day"
                                  className="font-normal cursor-pointer"
                                >
                                  Single Day
                                </FormLabel>
                              </div>
                              <div className="flex items-center gap-2">
                                <RadioGroupItem
                                  value="multi-day"
                                  id="multi-day"
                                />
                                <FormLabel
                                  htmlFor="multi-day"
                                  className="font-normal cursor-pointer"
                                >
                                  Multiple Days
                                </FormLabel>
                              </div>
                            </RadioGroup>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    {/* Single Day Meeting */}
                    {meetingType === "single-day" && (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 items-start">
                        <FormField
                          control={form.control}
                          name="startDate"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>Date</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant={"outline"}
                                      className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                      )}
                                    >
                                      {field.value ? (
                                        format(field.value, "PPP")
                                      ) : (
                                        <span>Pick a date</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-auto p-0"
                                  align="start"
                                >
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) =>
                                      date > new Date() ||
                                      date < new Date("1900-01-01")
                                    }
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="startTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel htmlFor="start-time">
                                Start Time
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="time"
                                  id="start-time"
                                  {...field}
                                  className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="duration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel htmlFor="duration">
                                Duration (hours)
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  id="duration"
                                  placeholder="1.5"
                                  step="0.5"
                                  min="0"
                                  {...field}
                                />
                              </FormControl>
                              <FormDescription>
                                e.g., 1.5 for 1 hour 30 minutes
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    {/* Multi-day Meeting */}
                    {meetingType === "multi-day" && (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="startDate"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>Start Date</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant={"outline"}
                                      className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                      )}
                                    >
                                      {field.value ? (
                                        format(field.value, "PPP")
                                      ) : (
                                        <span>Pick a date</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-auto p-0"
                                  align="start"
                                >
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) =>
                                      date > new Date() ||
                                      date < new Date("1900-01-01")
                                    }
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="endDate"
                          render={({ field }) => (
                            <FormItem className="flex flex-col">
                              <FormLabel>End Date</FormLabel>
                              <Popover>
                                <PopoverTrigger asChild>
                                  <FormControl>
                                    <Button
                                      variant={"outline"}
                                      className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                      )}
                                    >
                                      {field.value ? (
                                        format(field.value, "PPP")
                                      ) : (
                                        <span>Pick a date</span>
                                      )}
                                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                  </FormControl>
                                </PopoverTrigger>
                                <PopoverContent
                                  className="w-auto p-0"
                                  align="start"
                                >
                                  <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) => {
                                      const startDate =
                                        form.getValues("startDate")
                                      if (!startDate) return true
                                      return (
                                        date < startDate ||
                                        date < new Date("1900-01-01")
                                      )
                                    }}
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Image Upload Section */}
              <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:px-8">
                <div>
                  <h2 className="font-semibold text-foreground">
                    Meeting Image
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Upload a photo or screenshot from the meeting.
                  </p>
                </div>
                <div className="sm:max-w-3xl md:col-span-2">
                  <FormField
                    control={form.control}
                    name="image"
                    render={() => (
                      <FormItem>
                        <FormControl>
                          <div className="space-y-4">
                            {!uploadedImage ? (
                              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  className="hidden"
                                  id="image-upload"
                                />
                                <label
                                  htmlFor="image-upload"
                                  className="flex flex-col items-center gap-2 cursor-pointer"
                                >
                                  <Upload className="h-8 w-8 text-muted-foreground" />
                                  <div className="text-sm">
                                    <span className="font-medium text-foreground">
                                      Click to upload
                                    </span>
                                  </div>
                                  <p className="text-xs text-muted-foreground">
                                    PNG, JPG, GIF up to 0.5MB
                                  </p>
                                </label>
                              </div>
                            ) : (
                              <div className="relative group rounded-lg overflow-hidden bg-muted max-w-md">
                                <img
                                  src={uploadedImage.data || "/placeholder.svg"}
                                  alt="Uploaded meeting image"
                                  className="w-full h-64 object-cover"
                                />
                                <button
                                  type="button"
                                  onClick={removeImage}
                                  className="absolute top-2 right-2 bg-neutral text-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                                <div className="p-3 bg-muted">
                                  <p className="text-sm font-medium text-foreground truncate">
                                    {uploadedImage.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {(uploadedImage.size / 1024 / 1024).toFixed(
                                      2
                                    )}{" "}
                                    MB
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <Separator className="my-8" />

              {/* Submit Button */}
              <div className="flex justify-end gap-4 px-8">
                <Button variant="outline" type="button">
                  Cancel
                </Button>
                <Button type="submit">Log Meeting</Button>
              </div>
            </form>
          </Form>
        </div>
      </div>

      {/* Modals */}
      <AddClientDialog
        isOpen={isAddDialogOpen}
        onOpenChange={(open) => {
          setIsAddDialogOpen(open)
          if (!open) {
            setSelectedClient(null)
          }
        }}
        client={selectedClient || null}
        onSuccess={handleClientCreated}
      />

      <AddContactDialog
        isOpen={isAddContactDialogOpen}
        onClose={() => {
          setIsAddContactDialogOpen(false)
          setContactClientId(null)
        }}
        preSelectedClientId={contactClientId || ""}
      />
    </div>
  )
}
