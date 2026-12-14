'use client';

import React from 'react';
import { useCompaniesStore } from '@/app/store/companies/companiesStore';
import { InfoCompany } from '../components/InfoCompany';

const CompanyDetailPage = () => {
  const { selectedCompany, error } = useCompaniesStore();

  // El layout se encarga de obtener los datos. Esta página solo muestra el contenido.
  // El `loading.tsx` se mostrará automáticamente gracias al App Router.

  if (error) {
    return <div className="p-6 text-center text-red-500">No se pudo cargar la información de la compañía.</div>;
  }

  return <InfoCompany company={selectedCompany} />;
};

export default CompanyDetailPage;
