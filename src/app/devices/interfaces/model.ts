export class ModelParams {
  model_id?: string;
  name?: string;
  enabled?: boolean;
  page?: number;
  page_size?: number;
}

export interface ModelsRoot {
  success: boolean
  status: number
  message: string
  data: ModelsData
}

export interface ModelsData {
  current_page: number
  data: Model[]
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

export interface Model {
  id: string
  manufacturer_id: string
  name: string
  description: string
  part_number: string
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface Link {
  url?: string
  label: string
  active: boolean
}
