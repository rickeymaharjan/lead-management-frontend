"use client"

import LeadForm from "@/features/lead/components/lead-form"
import { withProtection } from "@/lib/hoc/with-protection"
import { PermissionKeys } from "@/config/permissions"

const LeadsPage = () => {
  return <LeadForm />
}

export default withProtection(LeadsPage, {
  permissions: PermissionKeys.LEAD.CREATE,
})
