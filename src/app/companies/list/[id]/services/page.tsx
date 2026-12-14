'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

// Importación dinámica con manejo de errores
const ServicesCompanies = dynamic(
  () => import('@/app/companies/list/components/ServicesCompanies')
    .then(mod => mod.default)
    .catch(err => {
      console.error('Error al cargar el componente ServicesCompanies:', err);
      throw err; // Relanza el error para que Next.js lo maneje
    }),
);

const ServicesCompanyPage = () => {
  const [hasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center p-4 bg-red-50 rounded-lg">
          <h2 className="text-lg font-medium text-red-800">Error al cargar los servicios</h2>
          <p className="text-red-600 mt-2">Por favor, intenta recargar la página o contacta al soporte.</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <ServicesCompanies />
    </div>
  );
};

export default ServicesCompanyPage;