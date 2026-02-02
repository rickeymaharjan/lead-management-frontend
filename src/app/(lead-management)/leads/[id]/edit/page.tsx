"use client"

import { useParams } from "next/navigation"

import LeadForm from "@/features/lead/components/lead-form"
import NotFound from "@/app/not-found"

import { useLeadById } from "@/features/lead/queries/lead-queries"

import { withProtection } from "@/lib/hoc/with-protection"
import { PermissionKeys } from "@/config/permissions"
import { LoadingSpinner } from "@/components/spinner"

const LeadsPage = () => {
  const params = useParams()
  const { id } = params

  const { data: lead, isLoading } = useLeadById(id as string)

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-full">
        <LoadingSpinner />
      </div>
    )

  if (!lead) return <NotFound buttonText="Go Back" href="/leads" />

  return <LeadForm lead={lead} />
}

export default withProtection(LeadsPage, {
  permissions: PermissionKeys.LEAD.CREATE,
})
