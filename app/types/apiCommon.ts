export type ListAPIQueryParams = {
  page?: number
  recordPerPage?: number
  search?: string
}

type ListAPIResponseData = {
  [key: string]: any
  records: Array<Record<string, string>>
  totalRecords: number
  page: number
  recordPerPage: number
  pages: number
}

export type ListAPIResponse = {
  data: ListAPIResponseData
  status: boolean
  status_code: number
  message: string
}

export type UpdateApiRequest = {
  bearerToken: string
  data: any
  id: string
}

export type AddApiRequest = {
  bearerToken: string
  data: any
}

export type UpdateSubModuleApiRequest = {
  bearerToken: string
  data: any
  id: string
  mainId: string
}

export type AddSubModuleApiRequest = {
  bearerToken: string
  data: any
  mainId: string
}

export type DeleteApiRequest = {
  bearerToken: string
  id: string
  [key: string]: string
}
