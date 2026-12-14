export class ManufactureParams {
  name?: string;
  enabled?: boolean;
  page?: number;
  page_size?: number;
}

export interface ManufactureRoot {
  success: boolean
  status: number
  message: string
  data: ManufactureData
}

export interface ManufactureData {
  current_page: number
  data: Manufacture[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url:  string | null
  path: string
  per_page: number
  prev_page_url:  string | null
  to: number
  total: number
}

export interface Manufacture {
  id: string
  name: string
  created_at: string
  updated_at: string
}

export interface Link {
  url?: string
  label: string
  active: boolean
}
