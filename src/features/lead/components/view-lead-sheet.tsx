"use client"

import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { InteractionTimeline } from "./interaction-timeline"
import { CloseLeadDialog } from "./close-lead-dialog"
import {
  Calendar,
  Flag,
  User,
  Mail,
  Phone,
  Briefcase,
  Coins,
  MoreVertical,
  Trash2,
  Edit2,
  Pencil,
  Calendar1,
  CalendarArrowDown,
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/format-currency"
import { formatDate } from "@/lib/format-date"
import { PermissionKeys } from "@/config/permissions"

import Link from "next/link"
import { CanAccess } from "@/features/auth/components/can-access"
import { LeadWithInteractionsReponse } from "../types/lead-types"
import { DeleteDialog } from "@/components/delete-alert-dialog"
import { useDeleteLead } from "../queries/lead-queries"
import { useAuthStore } from "@/store/auth-store"

interface LeadDetailsSheetProps {
  lead: LeadWithInteractionsReponse | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const priorityConfig = {
  High: "bg-red-50 text-red-700 border-red-200",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
  Low: "bg-green-50 text-green-700 border-green-200",
}

const statusConfig = {
  New: "bg-blue-50 text-blue-700 border-blue-200",
  Contacted: "bg-purple-50 text-purple-700 border-purple-200",
  Qualified: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Proposal: "bg-cyan-50 text-cyan-700 border-cyan-200",
  Negotiation: "bg-orange-50 text-orange-700 border-orange-200",
  Won: "bg-green-50 text-green-700 border-green-200",
  Lost: "bg-red-50 text-red-700 border-red-200",
  Void: "bg-neutral-50 text-neutral-700 border-neutral-200",
}

export function LeadDetailsSheet({
  lead,
  open,
  onOpenChange,
}: LeadDetailsSheetProps) {
  const [iscloseDialogOpen, setIsCloseDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const { isManager } = useAuthStore()

  const deleteLeadMutation = useDeleteLead()

  if (!lead) return null

  const primaryEmail =
    lead.contact.emails.find((e) => e.emailType === "primary") ||
    lead.contact.emails[0]

  const primaryPhone =
    lead.contact.phones.find((p) => p.phonetype === "primary") ||
    lead.contact.phones[0]

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl p-0">
        <SheetHeader className=" pt-6  pb-3">
          <SheetTitle className="text-2xl">{lead.title}</SheetTitle>
          <SheetDescription className="text-sm">
            {lead.description}
          </SheetDescription>
        </SheetHeader>

        <div className="px-6 pb-6 flex flex-col h-full min-h-0 space-y-6">
          <div className="flex items-center justify-between">
            {/* Status and Priority Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="outline"
                className={`font-medium ${
                  statusConfig[lead.status as keyof typeof statusConfig] ||
                  "bg-neutral-50 text-neutral-700"
                }`}
              >
                {lead.status}
              </Badge>

              {lead.isClosed && (
                <Badge
                  variant="outline"
                  className="font-medium bg-gray-50 text-gray-700 border-gray-200"
                >
                  Closed
                </Badge>
              )}

              <Badge
                variant="outline"
                className={`font-medium ${
                  priorityConfig[
                    lead.priority as keyof typeof priorityConfig
                  ] || "bg-neutral-50 text-neutral-700"
                }`}
              >
                <Flag className="mr-1 h-3 w-3" />
                {lead.priority} Priority
              </Badge>
            </div>

            {!lead.isClosed && (
              <div className="flex items-center gap-1">
                <CanAccess permissions={PermissionKeys.LEAD.UPDATE}>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setIsCloseDialogOpen(true)}
                  >
                    Close Lead
                  </Button>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link href={`/leads/${lead.id}/edit`}>
                        <Button
                          variant="secondary"
                          size="sm"
                          className="text-blue-600"
                        >
                          <Pencil />
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <span>Edit Lead</span>
                    </TooltipContent>
                  </Tooltip>
                </CanAccess>

                <CanAccess permissions={PermissionKeys.LEAD.DELETE}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="text-destructive"
                        onClick={() => setIsDeleteDialogOpen(true)}
                      >
                        <Trash2 />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <span>Delete Lead</span>
                    </TooltipContent>
                  </Tooltip>
                </CanAccess>
              </div>
            )}
          </div>

          {/* Key Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Lead Details
            </h3>
            <div
              className={`grid gap-x-4 gap-y-2.5 ${
                lead.isClosed ? "grid-cols-3" : "grid-cols-2"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Coins className="h-3.5 w-3.5" />
                  <span className="text-xs">Estimated Value</span>
                </div>
                <span className="text-sm font-semibold block">
                  {formatCurrency(lead.estimatedValue)}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span className="text-xs">Created</span>
                </div>
                <span className="text-sm font-medium block">
                  {formatDate(lead.created)}
                </span>
              </div>

              {lead.isClosed && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <CalendarArrowDown className="h-3.5 w-3.5" />
                    <span className="text-xs">Closed</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {formatDate(lead.followUps[0].loggedDate)}
                  </span>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Contact Information
            </h3>
            <div className="grid grid-cols-3 gap-x-4 gap-y-2.5">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <User className="h-3.5 w-3.5" />
                  <span className="text-xs">Name</span>
                </div>
                <span className="text-sm font-medium block">
                  {lead.contact.name} ({lead.contact.designation})
                </span>
              </div>
              {primaryEmail && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" />
                    <span className="text-xs">Email</span>
                  </div>
                  <a
                    href={`mailto:${primaryEmail.email}`}
                    className="text-sm font-medium block break-all hover:underline transition-all duration-200 hover:text-primary"
                  >
                    {primaryEmail.email}
                  </a>
                </div>
              )}
              {primaryPhone && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" />
                    <span className="text-xs">Phone</span>
                  </div>
                  <a
                    href={`tel:${primaryPhone.phonenumber}`}
                    className="text-sm font-medium block hover:underline transition-all duration-200 hover:text-primary"
                  >
                    {primaryPhone.phonenumber}
                  </a>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Interaction Timeline */}
          <ScrollArea className="flex-1 min-h-0">
            <InteractionTimeline
              lead={lead}
              followUps={lead.followUps}
              initialStatus="New"
              isClosed={lead.isClosed}
            />
          </ScrollArea>
        </div>
      </SheetContent>
      <CloseLeadDialog
        open={iscloseDialogOpen}
        onOpenChange={setIsCloseDialogOpen}
        lead={lead}
      />

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        mutation={deleteLeadMutation}
        variables={lead.id}
        title="Delete Lead"
        onSuccess={() => {
          setIsDeleteDialogOpen(false)
          onOpenChange(false)
        }}
      />
    </Sheet>
  )
}
