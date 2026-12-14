'use client';

import React from 'react';
import { useCompaniesStore } from '@/app/store/companies/companiesStore';
import { InfoCompany } from '../../components/InfoCompany';

const InfoCompanyPage = () => {
  const { selectedCompany, error } = useCompaniesStore();

  // El layout ya muestra los estados de carga y error globales.
  // Aquí podríamos tener estados más específicos si fuera necesario.
  if (error) {
    // El error principal se muestra en el layout, esto es un fallback.
    return <div className="p-2 text-center text-red-500">No se pudo cargar la información de la compañía.</div>;
  }

  return <InfoCompany company={selectedCompany} />;
};

export default InfoCompanyPage;
