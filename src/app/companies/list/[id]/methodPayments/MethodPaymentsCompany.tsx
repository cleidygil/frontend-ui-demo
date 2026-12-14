"use client";

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useApiClient } from '@/app/service/api';
import AddAccountAffiliate from './AddAccountAffiliate';
import { PaymentMethodCard } from './PaymentMethodCard';
import type { PaymentMethod } from './PaymentMethodCard';
import { IoWarningOutline } from 'react-icons/io5';

const MethodPaymentsCompany = () => {
  const { id: companyId } = useParams();
  const apiClient = useApiClient();


  const { data: paymentMethods, refetch } = useQuery<PaymentMethod[]>({ 
    queryKey: ['paymentMethods', companyId],
    queryFn: async () => {
      const response = await apiClient(`/api/companies/company-payment-methods?company_id=${companyId}`);
      return response.data.data || response.data;
    },
    enabled: !!companyId,
  });

  // if (isLoading) {
  //   return <Spinner label="Cargando métodos de pago..." />;
  // }

  return (
    <div className="p-4 space-y-4 bg-white rounded-2xl mt-6 border border-gray-200">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Métodos de Pago</h1>
        <AddAccountAffiliate id={companyId as string} onAdd={refetch} />
      </div>

      {paymentMethods && paymentMethods.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {paymentMethods.map((method: PaymentMethod) => (
            <PaymentMethodCard key={method.id} method={method} onUpdate={refetch} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-40 rounded-lg bg-gray-50 mt-8">
          <IoWarningOutline className="text-5xl text-gray-400" />
          <p className="text-gray-400">No hay métodos de pago afiliados.</p>
        </div>
      )}
    </div>
  );
};

export default MethodPaymentsCompany;
