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
import { ClientDetailResponse } from "../types/client-types"

interface ViewClientSheetProps {
  isSheetOpen: boolean
  setIsSheetOpen: (open: boolean) => void
  selectedClient: ClientDetailResponse
}

export default function ViewClientSheet({
  isSheetOpen,
  setIsSheetOpen,
  selectedClient,
}: ViewClientSheetProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredContacts =
    selectedClient?.contacts.filter(
      (contact) =>
        contact.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.designation
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        contact.emails?.some((e) =>
          e.email?.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        contact.phones?.some((p) =>
          p.number?.toLowerCase().includes(searchQuery.toLowerCase())
        )
    ) || []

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
          <SheetTitle className="text-2xl">{selectedClient?.name}</SheetTitle>
          <SheetDescription>
            View contact persons and client details
          </SheetDescription>
        </SheetHeader>

        {selectedClient && (
          <div className="px-6 pb-6 space-y-6">
            {/* Client Info - More Compact */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Client Information
              </h3>
              <div className="grid grid-cols-3 gap-x-4 gap-y-2.5">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" />
                    <span className="text-xs">Email</span>
                  </div>
                  <span
                    className="text-sm font-medium block break-all cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                    onClick={() => handleEmailClick(selectedClient.email)}
                  >
                    {selectedClient.email}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" />
                    <span className="text-xs">Phone</span>
                  </div>
                  <span
                    className="text-sm font-medium block cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                    onClick={() =>
                      handlePhoneClick(selectedClient.contactNumber)
                    }
                  >
                    {selectedClient.contactNumber}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="text-xs">Address</span>
                  </div>
                  <span className="text-sm font-medium block">
                    {selectedClient.address}
                  </span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Contact Persons */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Contact Persons
                </h3>
                <Badge variant="outline" className="text-xs">
                  {selectedClient.contacts.length}
                </Badge>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9"
                />
              </div>

              {/* Filtered Results Count */}
              {searchQuery && (
                <div className="text-xs text-muted-foreground">
                  {filteredContacts.length}{" "}
                  {filteredContacts.length === 1 ? "result" : "results"}
                </div>
              )}

              {/* Contact Cards */}
              <div className="space-y-3">
                {filteredContacts.length === 0 ? (
                  <div className="text-center py-8 text-sm text-muted-foreground">
                    {searchQuery
                      ? `No contacts found matching "${searchQuery}"`
                      : "No contacts available"}
                  </div>
                ) : (
                  filteredContacts.map((contact: any) => (
                    <div
                      key={contact.id}
                      className="p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <h4 className="font-semibold text-sm flex items-center gap-2">
                              <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                              {contact.name}{" "}
                              <span className="text-muted-foreground">•</span>{" "}
                              {contact.designation}
                            </h4>
                          </div>
                        </div>

                        <Separator />

                        <div className="space-y-2">
                          {contact.emails.length > 0 && (
                            <>
                              {contact.emails.map((emailItem: any) => (
                                <div
                                  key={emailItem.id}
                                  className="flex items-center gap-2 text-xs"
                                >
                                  <Mail className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                  <span className="text-muted-foreground w-12">
                                    {emailItem.type}
                                  </span>
                                  <span
                                    className="font-medium break-all cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                                    onClick={() =>
                                      handleEmailClick(emailItem.email)
                                    }
                                  >
                                    {emailItem.email}
                                  </span>
                                </div>
                              ))}
                            </>
                          )}
                          {contact.phones.length > 0 && (
                            <>
                              {contact.phones.map((phoneItem: any) => (
                                <div
                                  key={phoneItem.id}
                                  className="flex items-center gap-2 text-xs"
                                >
                                  <Phone className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                  <span className="text-muted-foreground w-12">
                                    {phoneItem.type}
                                  </span>
                                  <span
                                    className="font-medium cursor-pointer hover:underline transition-all duration-200 hover:text-primary"
                                    onClick={() =>
                                      handlePhoneClick(phoneItem.number)
                                    }
                                  >
                                    {phoneItem.number}
                                  </span>
                                </div>
                              ))}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
