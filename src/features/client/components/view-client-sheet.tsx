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
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Building2, User, Search } from "lucide-react"
import { toast } from "sonner"

interface ImprovedContactSheetProps {
  isSheetOpen: boolean
  setIsSheetOpen: (open: boolean) => void
  selectedContact: {
    id: string
    name: string
    clientName: string
    designation: string
    createdBy: string
    created: string
    email: Array<{
      id: string
      type: string
      email: string
    }>
    phone: Array<{
      id: string
      type: string
      number: string
    }>
  } | null
}

export default function ImprovedContactSheet({
  isSheetOpen,
  setIsSheetOpen,
  selectedContact,
}: ImprovedContactSheetProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCompany, setSelectedCompany] = useState<any | null>(null)
  const [filteredContacts, setFilteredContacts] = useState<any[]>([])

  // Get primary email and phone, fallback to first available
  const primaryEmail =
    selectedContact?.email?.find((e) => e.type === "primary")?.email ||
    selectedContact?.email?.[0]?.email
  const primaryPhone =
    selectedContact?.phone?.find((p) => p.type === "primary")?.number ||
    selectedContact?.phone?.[0]?.number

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
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto p-0">
        <SheetHeader className="px-6 pt-6 pb-4">
          <SheetTitle className="text-2xl">{selectedContact?.name}</SheetTitle>
          <SheetDescription>
            {selectedContact?.designation
              ? `${
                  selectedContact.designation.charAt(0).toUpperCase() +
                  selectedContact.designation.slice(1)
                } at ${selectedContact.clientName}`
              : "View contact details"}
          </SheetDescription>
        </SheetHeader>

        {selectedContact && (
          <div className="px-6 pb-6 space-y-6">
            {/* Contact Info - More Compact */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Contact Information
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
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
                    <User className="h-3.5 w-3.5" />
                    <span className="text-xs">Designation</span>
                  </div>
                  <span className="text-sm font-medium block capitalize">
                    {selectedContact.designation}
                  </span>
                </div>
                {primaryEmail && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Mail className="h-3.5 w-3.5" />
                      <span className="text-xs">Email</span>
                    </div>
                    <span
                      className="text-sm font-medium block break-all cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                      onClick={() => handleEmailClick(primaryEmail)}
                    >
                      {primaryEmail}
                    </span>
                  </div>
                )}
                {primaryPhone && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Phone className="h-3.5 w-3.5" />
                      <span className="text-xs">Phone</span>
                    </div>
                    <span
                      className="text-sm font-medium block cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                      onClick={() => handlePhoneClick(primaryPhone)}
                    >
                      {primaryPhone}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <Separator />

            {/* All Email Addresses */}
            {selectedContact.email && selectedContact.email.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Email Addresses ({selectedContact.email.length})
                </h3>
                <div className="space-y-2">
                  {selectedContact.email.map((emailItem) => (
                    <div
                      key={emailItem.id}
                      className="p-3 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-sm font-medium break-all cursor-pointer hover:underline transition-all duration-200 hover:text-primary flex-1"
                          onClick={() => handleEmailClick(emailItem.email)}
                        >
                          {emailItem.email}
                        </span>
                        {emailItem.type === "primary" && (
                          <Badge variant="default" className="text-xs shrink-0">
                            Primary
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All Phone Numbers */}
            {selectedContact.phone && selectedContact.phone.length > 0 && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Phone Numbers ({selectedContact.phone.length})
                  </h3>
                  <div className="space-y-2">
                    {selectedContact.phone.map((phoneItem) => (
                      <div
                        key={phoneItem.id}
                        className="p-3 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-sm font-medium cursor-pointer hover:underline transition-all duration-200 hover:text-primary flex-1"
                            onClick={() => handlePhoneClick(phoneItem.number)}
                          >
                            {phoneItem.number}
                          </span>
                          {phoneItem.type === "primary" && (
                            <Badge
                              variant="default"
                              className="text-xs shrink-0"
                            >
                              Primary
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
