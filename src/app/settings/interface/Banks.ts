export interface BankData {
  success: boolean
  status: number
  message: object | string
  data: Data
}

export interface Data {
  current_page: number
  data:  Banks[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url: string
  path: string
  per_page: number
  prev_page_url: string | null
  to: number
  total: number
}
export interface Banks {
  id: string
  name: string
  acronym?: string
  code: string
  associated: boolean
  available: boolean
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export class BanksParams {
  page?: number;
  per_page?: number;
  search?: string;
  status?:string
}

export interface Link {
  url?: string
  label: string
  active: boolean
}
