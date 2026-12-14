"use client";

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useApiClient } from '@/app/service/api';
import { IoWarningOutline } from 'react-icons/io5';
import { Spinner } from '@/components/Spinner';
import { AccountPaymentCard } from './components/AccountPaymentCard';
import AddAccountAffiliate from '../affiliatedAccounts/components/AddAccountAffiliate';

interface AccountPayment {
  id: string;
  company_id: string;
  bank_id: string;
  number: string;
  mobile?: string;
  email?: string;
  is_active?: boolean;
  is_main?: boolean;
  bank?: {
    id: string;
    name?: string;
  };
  company?: {
    id: string;
    name?: string;
  };
}

const AccountPaymentsCompany = () => {
  const { id: companyId } = useParams();
  const apiClient = useApiClient();
  const validCompanyId = typeof companyId === "string" ? companyId : undefined;
  const { data: AccountPayments, refetch, isLoading } = useQuery<AccountPayment[]>({
    queryKey: ['AccountPayments', validCompanyId],
    queryFn: async () => {
      const response = await apiClient(`/api/companies/bank-accounts?company_id=${validCompanyId}`);
      const accounts = response.data.data || response.data;

      // Filtro adicional en el frontend para mayor seguridad
      return accounts.filter((account: AccountPayment) => account.company_id === validCompanyId);
    },
    enabled: !!validCompanyId,
  });
  if (!validCompanyId) {
    return (
      <div className="p-4 space-y-4 bg-white rounded-2xl mt-6 border border-gray-200">
        <div className="flex flex-col items-center justify-center h-40 rounded-lg bg-red-50 mt-8">
          <IoWarningOutline className="text-5xl text-red-400" />
          <p className="text-red-400">Error: No se pudo identificar la compañía.</p>
        </div>
      </div>
    );
  }
  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className="p-4 space-y-4 bg-white rounded-2xl mt-6 border border-gray-200">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Cuentas afiliadas</h1>
        <AddAccountAffiliate onAdd={refetch} />
      </div>

      {AccountPayments && AccountPayments.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-6">
          {AccountPayments.map((accountPayment: AccountPayment) => (
            <AccountPaymentCard key={accountPayment.id} accountPayment={accountPayment} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-40 rounded-lg bg-gray-50 mt-8">
          <IoWarningOutline className="text-5xl text-gray-400" />
          <p className="text-gray-400">No hay Cuentas afiliadas.</p>
        </div>
      )}
    </div>
  );
};

export default AccountPaymentsCompany;
