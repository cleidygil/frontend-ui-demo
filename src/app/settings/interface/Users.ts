export interface RootUsers {
  success: boolean
  message: string
  data: DataUsers
  status: number
}

export interface DataUsers {
  current_page: number
  data: UsersAll[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number
  total: number
}

export interface UsersAll {
  id: string
  identification: string
  name: string
  email: string
  email_verified_at: string | null
  parent_id?: string
  active: boolean
  is_admin?: string
  created_at: string
  updated_at: string
  deleted_at: string | null
  api_keys: ApiKey[]
}

export interface ApiKey {
  id: string
  user_id: string
  api_key: string
  api_key_secret: string
  revoked: boolean
  expires_at: string
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface Link {
  url?: string
  label: string
  active: boolean
}
export class UserParams {
  page?: number;
  search?: string;
  status?:string
}