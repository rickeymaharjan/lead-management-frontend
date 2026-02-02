import { CreateCompanyInput } from "./company-schemas"

export type CompanyResponse = {
  id: string
  name: string
  address: string
  contactNumber: string
  email: string
  created: Date
}

export type UpdateCompanyInput = CreateCompanyInput & {
  id: string
}
