"use client"

import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  ArrowRight,
  XCircle,
} from "lucide-react"
import { formatDate } from "@/lib/format-date"
import { useDashboardInteractions } from "@/features/dashboard/queries/dashboard-queries"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"

interface RecentInteractionsProps {
  userId: string | null
  maxItems?: number
}

const mediumConfig = {
  Phone: {
    icon: Phone,
    color: "bg-blue-50 text-blue-600",
  },
  Email: {
    icon: Mail,
    color: "bg-purple-50 text-purple-600",
  },
  Meeting: {
    icon: Calendar,
    color: "bg-emerald-50 text-emerald-600",
  },
  Note: {
    icon: MessageSquare,
    color: "bg-amber-50 text-amber-600",
  },
}

const statusColors: Record<string, string> = {
  New: "bg-blue-50 text-blue-700 border-blue-200",
  Contacted: "bg-purple-50 text-purple-700 border-purple-200",
  Qualified: "bg-green-50 text-green-700 border-green-200",
  Negotiation: "bg-orange-50 text-orange-700 border-orange-200",
  Lost: "bg-red-50 text-red-700 border-red-200",
  Won: "bg-emerald-50 text-emerald-700 border-emerald-200",
}

export function RecentInteractions({
  userId,
  maxItems = 10,
}: RecentInteractionsProps) {
  const { data, isLoading } = useDashboardInteractions(userId ?? "")

  const activities = data ?? []
  const displayedActivities = activities.slice(0, maxItems)

  if (isLoading) {
    return (
      <div className="space-y-4 pr-4">
        <Skeleton className="h-6 w-3/4 mb-8 mt-2" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <Skeleton className="h-8 w-8 rounded-full" />
                {i < 2 && (
                  <div className="w-0.5 flex-1 bg-neutral-200 my-1.5" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-5 w-1/3" />
              </div>
            </div>
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <Skeleton className="h-8 w-8 rounded-full" />
                {i < 2 && (
                  <div className="w-0.5 flex-1 bg-neutral-200 my-1.5" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-5 w-1/3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (activities.length === 0) {
    return (
      <div className="flex flex-col h-full flex-1 items-center justify-center py-8 text-center border border-dashed border-border rounded-md">
        <img
          src="/illustrations/meeting-1.png"
          alt="empty-state"
          width={150}
          height={150}
        />
        <p className="text-sm text-neutral-500 mb-1">No recent activities</p>
        <p className="text-xs text-neutral-400">
          Activities will appear here as they happen
        </p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      <h2 className="text-lg font-semibold">Recent Interactions</h2>
      <ScrollArea className="h-full">
        <div className="pr-4">
          {displayedActivities.map((activity, index) => {
            const isClosing = !!activity.closingReason
            const isLast = index === displayedActivities.length - 1
            const Icon = activity.interactionMedium
              ? mediumConfig[activity.interactionMedium].icon
              : MessageSquare
            const iconColor = activity.interactionMedium
              ? mediumConfig[activity.interactionMedium].color
              : "bg-neutral-50 text-neutral-600"

            return (
              <div key={activity.id} className="flex gap-3">
                {/* Timeline with icon */}
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      isClosing ? "bg-red-50 text-red-600" : iconColor
                    }`}
                  >
                    {isClosing ? (
                      <XCircle className="h-4 w-4" />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </div>
                  {!isLast && (
                    <div className="w-0.5 flex-1 bg-neutral-200 my-1.5" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="rounded-lg border-neutral-200 bg-white pb-2 pt-0.5 transition-all">
                    {/* Header with title and date */}
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="text-[13px] font-medium text-neutral-900 flex-1 truncate">
                        {activity.title}
                      </h4>
                      <span className="text-xs text-neutral-400 shrink-0">
                        {formatDate(activity.loggedDate)}
                      </span>
                    </div>

                    {/* Creator and status with closing badge */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <p className="text-xs text-neutral-500 truncate">
                        {activity.createdBy}
                      </p>
                      {isClosing && (
                        <Badge
                          variant="outline"
                          className="shrink-0 bg-red-50 text-red-700 border-red-200 text-xs h-5 px-2"
                        >
                          Closed
                        </Badge>
                      )}
                    </div>

                    {/* Status transition */}
                    <div className="flex items-center gap-1.5 mb-2">
                      <Badge
                        variant="outline"
                        className={`text-xs h-5 px-2 font-medium ${
                          statusColors[activity.previousStatus] ||
                          "bg-neutral-50 text-neutral-700 border-neutral-200"
                        }`}
                      >
                        {activity.previousStatus ?? "New"}
                      </Badge>
                      <ArrowRight className="h-3 w-3 text-neutral-400" />
                      <Badge
                        variant="outline"
                        className={`text-xs h-5 px-2 font-medium ${
                          statusColors[activity.currentStatus] ||
                          "bg-neutral-50 text-neutral-700 border-neutral-200"
                        }`}
                      >
                        {activity.currentStatus}
                      </Badge>
                    </div>

                    {/* Discussion points or closing reason */}
                    {activity.discussionPoints || activity.closingReason ? (
                      <p className="text-xs text-neutral-600 line-clamp-2">
                        {isClosing
                          ? activity.closingReason
                          : activity.discussionPoints}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
