export interface SNPPayment {
  company: string;
  bank_origin: string;
  bank_destiny: string;
  account_number?: string;
  reference: string;
  payment_method: string;
  date: string;
  status: string;
  amount: string;
}

export interface SNPPaymentResponse {
  current_page: number;
  data: SNPPayment[];
  last_page?: number;
  per_page?: number;
  total?: number;
}

export interface SNPPaymentParams {
  company_id?: number;
  account_number?: string;
  page?: number;
  per_page?: number;
}
