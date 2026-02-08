"use client"

import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  AlertCircle,
  ArrowRight,
  Plus,
  Pencil,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { InteractionForm } from "./interaction-form"
import { useState } from "react"

import { formatDate } from "@/lib/format-date"

import { FollowUp } from "../types/lead-types"

interface InteractionTimelineProps {
  lead?: any
  followUps: FollowUp[]
  initialStatus?: string
  isClosed?: boolean
  onEdit?: (followUp: FollowUp) => void
}

const mediumConfig = {
  Phone: {
    icon: Phone,
    label: "Phone",
    color: "bg-blue-50 text-blue-700 border-blue-200",
  },
  Email: {
    icon: Mail,
    label: "Email",
    color: "bg-purple-50 text-purple-700 border-purple-200",
  },
  Meeting: {
    icon: Calendar,
    label: "Meeting",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  Note: {
    icon: MessageSquare,
    label: "Note",
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
}

const isFollowUpLate = (
  loggedDate: string,
  previousFollowUpDate: string
): boolean => {
  const logged = new Date(loggedDate)
  const previousFollowUp = new Date(previousFollowUpDate)
  return logged > previousFollowUp
}

const isFollowUpEarly = (
  loggedDate: string,
  previousFollowUpDate: string
): boolean => {
  const logged = new Date(loggedDate)
  const previousFollowUp = new Date(previousFollowUpDate)
  const diffDays = Math.floor(
    (previousFollowUp.getTime() - logged.getTime()) / (1000 * 60 * 60 * 24)
  )
  return diffDays >= 2
}

export function InteractionTimeline({
  lead,
  followUps,
  initialStatus = "New",
  isClosed = false,
}: InteractionTimelineProps) {
  const [isInteractionDialogOpen, setIsInteractionDialogOpen] = useState(false)
  const [selectedInteraction, setSelectedInteraction] =
    useState<FollowUp | null>(null)

  const handleEditFollowUp = (followUp: FollowUp) => {
    setSelectedInteraction(followUp)
    setIsInteractionDialogOpen(true)
  }

  if (followUps.length === 0) {
    return (
      <div className="overflow-y-auto h-full">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-neutral-600">
            Interaction History
          </h3>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              console.log("clicked")
              setIsInteractionDialogOpen(true)
            }}
          >
            <Plus /> Log Interaction
          </Button>
        </div>
        <div className="rounded-lg border border-dashed border-neutral-300 py-12 text-center">
          <MessageSquare className="mx-auto mb-3 h-8 w-8 text-neutral-300" />
          <p className="text-sm text-neutral-500">No interactions yet</p>
          <p className="text-xs text-neutral-400 mb-4">
            Add your first interaction to get started
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-y-auto h-full">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-600">
          Interaction History
        </h3>

        {!isClosed && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsInteractionDialogOpen(true)}
          >
            <Plus /> Log Interaction
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {followUps.map((followUp, index) => {
          const config =
            mediumConfig[
              followUp.interactionMedium as keyof typeof mediumConfig
            ]
          const Icon = config?.icon || MessageSquare

          const isLatestInteraction = index === 0
          const isClosingReason = followUp.closingReason ? true : false

          const previousStatus =
            index === followUps.length - 1
              ? initialStatus
              : followUps[index + 1].status

          const previousFollowUpDate =
            index === followUps.length - 1
              ? null
              : followUps[index + 1].followUpDate

          const isLate = previousFollowUpDate
            ? isFollowUpLate(followUp.loggedDate, previousFollowUpDate)
            : false
          const isEarly = previousFollowUpDate
            ? isFollowUpEarly(followUp.loggedDate, previousFollowUpDate)
            : false

          const isClosingInteraction = !!followUp.closingReason

          return (
            <div key={followUp.id} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div
                  className={`rounded-full p-2 ${
                    isClosingInteraction
                      ? "bg-red-50 text-red-700 border-red-200"
                      : config?.color ||
                        "bg-neutral-50 text-neutral-700 border-neutral-200"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                {index !== followUps.length - 1 && (
                  <div className="my-2 w-0.5 flex-1 bg-neutral-200" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Only show medium badge for non-closing interactions */}
                      {!isClosingInteraction && (
                        <Badge
                          variant="outline"
                          className={`text-xs font-medium ${
                            config?.color ||
                            "bg-neutral-50 text-neutral-700 border-neutral-200"
                          }`}
                        >
                          {config?.label || followUp.interactionMedium}
                        </Badge>
                      )}

                      {/* Status transition */}
                      <div className="flex items-center gap-1.5">
                        <Badge
                          variant="secondary"
                          className="text-xs font-normal bg-neutral-100 text-neutral-600"
                        >
                          {previousStatus}
                        </Badge>
                        <span className="text-neutral-400">
                          <ArrowRight size={15} />
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-xs font-normal bg-neutral-100 text-neutral-600"
                        >
                          {followUp.status}
                        </Badge>
                      </div>

                      {/* Edit button for latest interaction */}
                      {isLatestInteraction && !isClosingInteraction && (
                        <button
                          onClick={() => handleEditFollowUp(followUp)}
                          className="ml-auto flex items-center justify-center h-8 w-8 rounded-md hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 transition-colors"
                          aria-label="Edit interaction"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {/* Show closing reason for closing interactions, discussion points for others */}
                    <p className="mt-2 text-sm font-medium text-neutral-900">
                      {isClosingInteraction
                        ? followUp.closingReason
                        : followUp.discussionPoints}
                    </p>

                    <div className="mt-2 flex items-center gap-3">
                      <p
                        className={`text-xs ${
                          !isClosingInteraction && isEarly
                            ? "text-green-600"
                            : !isClosingInteraction && isLate
                            ? "text-red-600"
                            : "text-neutral-500"
                        }`}
                      >
                        Logged: {formatDate(followUp.loggedDate)}
                      </p>

                      {/* Show timing indicator for non-last interactions */}
                      {previousFollowUpDate && (
                        <div className="flex items-center gap-1">
                          {!isClosingInteraction && isLate ? (
                            <span className="text-xs text-red-600 font-medium flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" />
                              Late
                            </span>
                          ) : !isClosingInteraction && isEarly ? (
                            <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Early
                            </span>
                          ) : (
                            <span className="text-xs text-neutral-500 flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              {!isClosingInteraction && "On time"}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Show different content for closing vs regular interactions */}
                    {isClosingInteraction ? (
                      <div className="mt-2 flex items-center gap-1.5 rounded p-2 bg-red-50">
                        <CheckCircle2 className="h-3.5 w-3.5 text-red-600" />
                        <span className="text-xs text-red-600 font-medium">
                          Lead closed
                        </span>
                      </div>
                    ) : (
                      <div className="mt-2 flex items-center gap-1.5 rounded p-2 bg-neutral-50">
                        <Calendar className="h-3.5 w-3.5" />
                        <span className="text-xs text-neutral-600">
                          Next follow-up: {formatDate(followUp.followUpDate)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <InteractionForm
        interaction={selectedInteraction || null}
        isOpen={isInteractionDialogOpen}
        onOpenChange={(open) => {
          setIsInteractionDialogOpen(open)
          if (!open) {
            setSelectedInteraction(null)
          }
        }}
        lead={lead}
      />
    </div>
  )
}
