import { create } from 'zustand';
import apiClient from '@/app/service/client';
import { useCompaniesStore } from '@/app/store/companies/companiesStore';

/**
 * @interface EnrichedTransaction
 * Transacción con datos adicionales para la vista.
 */
export interface EnrichedTransaction {
  id: string;
  company_id?: string;
  company_name?: string;
  currency?: string;
  description?: string;
  service_config_id?: string;
  internal_reference?: string;
  external_reference?: string;
  additional_details?: string;
  communication_log?: string;
  status?: string;
  amount?: number;
  service_name?: string;
  bank_name?: string;
  initiated_at?: string;
}

interface TransactionsState {
  transactions: EnrichedTransaction[];
  count: number;
  isLoading: boolean;
  error: string | null;
  selectedTransaction: EnrichedTransaction | null;
  page: number;
  limit: number;
  totalPages: number;
}

interface RawTransaction {
  id: string | number;
  amount?: number | string | null;
  company_name?: string | null;
  service_name?: string | null;
  bank_name?: string | null;
  [key: string]: unknown;
}

type TransactionFilters = Record<string, unknown>;
type TransactionPagination = { page: number; per_page: number };

const initialState: TransactionsState = {
  transactions: [],
  count: 0,
  isLoading: false,
  error: null,
  selectedTransaction: null,
  page: 1,
  limit: 10,
  totalPages: 1,
};

interface TransactionActions {
  fetchTransactionsCompany: (
    companyId: string,
    filters?: TransactionFilters,
    pagination?: TransactionPagination
  ) => Promise<void>;
  fetchTransactionsAll: (
    filters?: TransactionFilters,
    pagination?: TransactionPagination
  ) => Promise<void>;
  selectTransaction: (transaction: EnrichedTransaction | null) => void;
  reset: () => void;
}
/**
 * El backend ahora devuelve `service_name` y `bank_name`, por lo que
 * solo transformamos tipos y aplicamos valores por defecto.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isRawTransaction(value: unknown): value is RawTransaction {
  return isRecord(value) && (typeof value.id === 'string' || typeof value.id === 'number');
}

function extractTransactions(response: unknown): RawTransaction[] {
  if (!isRecord(response)) return [];
  const payload = response.data;
  const transactions = Array.isArray(payload)
    ? payload
    : isRecord(payload)
      ? payload.data
      : undefined;
  return Array.isArray(transactions) ? transactions.filter(isRawTransaction) : [];
}

function enrichTransaction(tx: RawTransaction, companyName: string): EnrichedTransaction {
  return {
    ...tx,
    id: String(tx.id),
    amount: Number(tx.amount) || 0,
    company_name: typeof tx.company_name === 'string' ? tx.company_name : companyName || 'N/A',
    service_name: typeof tx.service_name === 'string' ? tx.service_name : 'Debito inmediato',
    bank_name: typeof tx.bank_name === 'string' ? tx.bank_name : 'No disponible',
  };
}

/**
 * ---- Store Zustand ----
 */
export const useTransactionsStore = create<TransactionsState & TransactionActions>((set) => ({
  ...initialState,

  selectTransaction: (transaction) => set({ selectedTransaction: transaction }),

  reset: () => {
    // Ya no usamos serviceConfigCache al eliminar llamadas extra.
    // Si en un futuro vuelve a ser necesario, reinicialo aquí.
    set({ ...initialState });
  },

  fetchTransactionsAll: async (filters = {}, pagination = { page: 1, per_page: 15 }) => {
    set({ isLoading: true, error: null });
    try {
      const queryParams = new URLSearchParams();

      // Append filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          queryParams.append(key, String(value));
        }
      });

      // Append pagination to query params
      Object.entries(pagination).forEach(([key, value]) => {
        queryParams.append(key, String(value));
      });

      const response: unknown = await apiClient(`/api/orchestrator/transactions?${queryParams.toString()}`);
      const data = extractTransactions(response);
      const enrichedTransactions = data.map((tx) =>
        enrichTransaction(tx, typeof tx.company_name === 'string' ? tx.company_name : 'N/A')
      );

      set({
        transactions: enrichedTransactions,
        count: data.length,
        page: pagination.page,
        limit: pagination.per_page,
        totalPages: Math.ceil(data.length / pagination.per_page),
      });
    } catch (error: unknown) {
      console.error('Error fetching all transactions:', error);
      set({ error: error instanceof Error ? error.message : 'Failed to fetch transactions' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchTransactionsCompany: async (companyId, filters = {}, pagination = { page: 1, per_page: 15 }) => {
    set({ isLoading: true, error: null });
    try {
      await useCompaniesStore.getState().fetchCompanyById(companyId);
      const { selectedCompany } = useCompaniesStore.getState();

      if (!selectedCompany) throw new Error('No se pudieron cargar los detalles de la compañía.');

      const queryParams = new URLSearchParams();

      // Append filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          queryParams.append(key, String(value));
        }
      });

      // Append pagination to query params
      Object.entries(pagination).forEach(([key, value]) => {
        queryParams.append(key, String(value));
      });

      const response: unknown = await apiClient(`/api/orchestrator/transactions/company/${companyId}?${queryParams.toString()}`);
      const responseData = isRecord(response) ? response : {};
      const rawTransactions = extractTransactions(response);
      const totalCount = typeof responseData.total === 'number' ? responseData.total : 0;
      const currentPage = typeof responseData.current_page === 'number' ? responseData.current_page : 1;
      const limit = typeof responseData.per_page === 'number' ? responseData.per_page : 15;
      const enrichedTransactions = rawTransactions.map((tx) =>
        enrichTransaction(tx, selectedCompany.name)
      );

      set({
        transactions: enrichedTransactions,
        count: totalCount,
        isLoading: false,
        page: currentPage,
        limit: limit,
        totalPages: Math.ceil(totalCount / limit),
      });
    } catch (e: unknown) {
      console.error('Error fetching company transactions:', e);
      set({
        error: e instanceof Error ? e.message : 'Failed to process transactions',
        isLoading: false,
      });
    }
  },
}));