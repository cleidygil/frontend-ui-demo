'use client';

import React, { useEffect, ReactNode } from 'react';
import { useParams } from 'next/navigation';
import { useCompaniesStore } from '@/app/store/companies/companiesStore';
import { HeaderCompany } from '../components/HeaderCompany';
import { CompanyNavTabs } from '../components/CompanyNavTabs';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const CompanyDetailLayout = ({ children }: { children: ReactNode }) => {
  const params = useParams();
  const { id } = params;
  const {
    selectedCompany,
    fetchCompanyById,
  } = useCompaniesStore();

  useEffect(() => {
    if (id) {
      fetchCompanyById(id as string);
    }
  }, [id, fetchCompanyById]);

  // Se elimina la lógica de isLoading y error de aquí para permitir que loading.tsx funcione.

  return (
    <div>
      {/* Estos componentes deben poder manejar un estado inicial nulo */}
      <HeaderCompany company={selectedCompany} />
      <CompanyNavTabs />
      <QueryClientProvider client={queryClient}>
        <main>{children}</main>
      </QueryClientProvider>
    </div>
  );
};

export default CompanyDetailLayout;
