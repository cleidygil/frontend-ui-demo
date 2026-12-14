export class ServiceParams {
  page?: number;
  search?: string;
  status?:string
}
export interface DataServices {
  data: Services[]
}

export interface Services {
  id: string
  name: string
  description: string
  code: string
  active: boolean
  created_at: string
  updated_at: string
  deleted_at: string| null
  prices: null| Prices[]
}
export interface Prices {
  id: string
  service_id: string
  price: string
  created_at: string
  updated_at: string
  deleted_at: string | null
}
