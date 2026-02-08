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
import {
  Mail,
  Phone,
  MapPin,
  Building2,
  User,
  Briefcase,
  Calendar,
} from "lucide-react"
import { toast } from "sonner"
import { formatDate } from "@/lib/format-date"

import { ContactResponse } from "../types/contact-types"

interface ContactDetailSheetProps {
  isSheetOpen: boolean
  setIsSheetOpen: (open: boolean) => void
  selectedContact: ContactResponse | null
}

export default function ContactDetailSheet({
  isSheetOpen,
  setIsSheetOpen,
  selectedContact,
}: ContactDetailSheetProps) {
  const handlePhoneClick = async (phoneNumber: string) => {
    try {
      await navigator.clipboard.writeText(phoneNumber)
      toast.success("Phone number copied to clipboard!", {
        description: phoneNumber,
        duration: 2000,
      })
    } catch (err) {
      toast.error("Failed to copy phone number")
    }
  }

  const handleEmailClick = (email: string) => {
    window.open(`mailto:${email}`, "_self")
  }

  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto p-0">
        <SheetHeader className="px-6 pt-6 pb-4">
          <SheetTitle className="text-2xl">{selectedContact?.name}</SheetTitle>
          <SheetDescription>
            View contact details and client information
          </SheetDescription>
        </SheetHeader>

        {selectedContact && (
          <div className="px-6 pb-6 space-y-6">
            {/* Contact Info */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Contact Information
              </h3>
              <div className="grid grid-cols-3 gap-x-4 gap-y-2.5">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Building2 className="h-3.5 w-3.5" />
                    <span className="text-xs">Client</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {selectedContact.clientName}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span className="text-xs">Designation</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {selectedContact.designation}
                  </span>
                </div>

                <div className="space-y-1 col-span-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span className="text-xs">Created</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {formatDate(selectedContact.created)}
                  </span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Email Addresses */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Email Addresses
                </h3>
                <Badge variant="outline" className="text-xs">
                  {selectedContact.emails.length}
                </Badge>
              </div>

              <div className="space-y-2">
                {selectedContact.emails.map((email, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <Mail className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        <span
                          className="text-sm font-medium break-all cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                          onClick={() => handleEmailClick(email.email)}
                        >
                          {email.email}
                        </span>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs shrink-0 capitalize"
                      >
                        {email.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Phone Numbers */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Phone Numbers
                </h3>
                <Badge variant="outline" className="text-xs">
                  {selectedContact.phones.length}
                </Badge>
              </div>

              <div className="space-y-2">
                {selectedContact.phones.map((phone, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        <span
                          className="text-sm font-medium cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                          onClick={() => handlePhoneClick(phone.number)}
                        >
                          {phone.number}
                        </span>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs shrink-0 capitalize"
                      >
                        {phone.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
