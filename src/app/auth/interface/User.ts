  export interface Root {
  success: boolean
  message: string
  data: Data
  status: number
}

export interface Data {
  redis_registered: boolean
  api_key: string
  user: User
  services: unknown[]
  direct: unknown[]
  via_roles: string[] // Permisos del usuario
  roles: string[]
}

export interface User {
  roles: string[]
  via_roles?: string[]
  menus?: Menu[]
  id: string
  identification: string
  lastname: string
  name: string
  email: string
  phone: string
  parent_id: string
  company_id: string
  is_active: boolean
  is_admin: boolean
}

export interface Menu {
  id: number;
  name: string;
  path: string;
  icon?: string;
  parent: number | null;
  children?: Menu[];
  requiredRoles?: string[];
}

export interface company {
  id: string
  name: string
  identification: string
  fiscal_address: string
  email: string
  phone: string
  mobile: string
  company: number
  company_name: string
  is_active: boolean
}

export interface roles {
  id: string
  name: string
}

export interface via_roles {
  id: string
  name: string
}

export interface services {
  id: string
  name: string
  description: string
  price: number
  is_active: boolean
  company_id: string
}

export interface configuration {
  id: string
  service_id: string
  bank_id: string
  branch_id: string
  settings: string
  api_key: string
  active: boolean
}