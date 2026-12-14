export interface DevicesData {
  success: boolean
  status: number
  message: string
  data: Devices[]
}

export interface Devices {
  id: string
  model_id: string
  mac_address: string
  serial_number: string
  enabled: boolean
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export class DeviceParams {
  page?: number
  search?: string
  status?: string
}