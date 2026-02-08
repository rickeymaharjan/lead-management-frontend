"use client"

import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  Clock,
  User,
  Building2,
  FileText,
  Image as ImageIcon,
  Timer,
} from "lucide-react"
import { MeetingLogResponse } from "../types/meeting-types"
import { formatDate } from "@/lib/format-date"
import FileViewerModal from "@/components/file-viewer-modal"

interface ViewMeetingLogSheetProps {
  isSheetOpen: boolean
  setIsSheetOpen: (open: boolean) => void
  selectedMeeting: MeetingLogResponse
}

export default function ViewMeetingLogSheet({
  isSheetOpen,
  setIsSheetOpen,
  selectedMeeting,
}: ViewMeetingLogSheetProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false)

  const formatTime = (timeString?: string) => {
    if (!timeString) return "Not specified"
    return timeString
  }

  const handleViewAttachment = () => {
    if (selectedMeeting.imageData) {
      setIsViewerOpen(true)
    }
  }

  if (!selectedMeeting) {
    return null
  }

  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto p-0">
        <SheetHeader className="px-6 pt-6 pb-4">
          <SheetTitle className="text-2xl">{selectedMeeting?.title}</SheetTitle>
          <SheetDescription>
            View details of the meeting log, including description, schedule,
            and any attachments.
          </SheetDescription>
        </SheetHeader>

        {selectedMeeting && (
          <div className="px-6 pb-6 space-y-6">
            {/* Meeting Info */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Description
              </h3>
              <p className="text-sm">{selectedMeeting.description}</p>
            </div>

            <Separator />
            {/* Meeting Info */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Meeting Information
              </h3>
              <div className="grid grid-cols-3 gap-x-4 gap-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Building2 className="h-3.5 w-3.5" />
                    <span className="text-xs">Client</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {selectedMeeting.client}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <User className="h-3.5 w-3.5" />
                    <span className="text-xs">Contact Person</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {selectedMeeting.contact}
                  </span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Date & Time */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Schedule
              </h3>
              <div className="grid grid-cols-3 gap-x-4 gap-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span className="text-xs">Start Date</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {formatDate(selectedMeeting.startDate)}
                  </span>
                </div>
                {selectedMeeting.endDate && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      <span className="text-xs">End Date</span>
                    </div>
                    <span className="text-sm font-medium block">
                      {formatDate(selectedMeeting.endDate)}
                    </span>
                  </div>
                )}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    <span className="text-xs">Start Time</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {formatTime(selectedMeeting.startTime)}
                  </span>
                </div>
                {selectedMeeting.duration && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Timer className="h-3.5 w-3.5" />
                      <span className="text-xs">Duration</span>
                    </div>
                    <span className="text-sm font-medium block">
                      {selectedMeeting.duration} hours
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Attachment */}
            {selectedMeeting.imageName && selectedMeeting.imageData && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Attachment
                  </h3>
                  <div className="flex items-center gap-3 p-4 rounded-lg border bg-card">
                    <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
                      {selectedMeeting.imageName
                        .toLowerCase()
                        .endsWith(".pdf") ? (
                        <FileText className="h-5 w-5 text-primary" />
                      ) : (
                        <ImageIcon className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {selectedMeeting.imageName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {selectedMeeting.imageName
                          .toLowerCase()
                          .endsWith(".pdf")
                          ? "PDF Document"
                          : "Image File"}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleViewAttachment}
                    >
                      View
                    </Button>
                  </div>
                </div>
              </>
            )}

            <Separator />

            {/* Metadata */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Metadata
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Created:</span>
                  <span className="ml-2 font-medium">
                    {formatDate(selectedMeeting.created)}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Updated:</span>
                  <span className="ml-2 font-medium">
                    {formatDate(selectedMeeting.updated)}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Created By:</span>
                  <span className="ml-2 font-medium">
                    {selectedMeeting.createdBy}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <FileViewerModal
          isOpen={isViewerOpen}
          onClose={() => setIsViewerOpen(false)}
          fileName={selectedMeeting.imageName || "Attachment"}
          fileData={selectedMeeting.imageData || ""}
          fileType="auto"
        />
      </SheetContent>
    </Sheet>
  )
}
