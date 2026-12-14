'use client';

import { createContext, useContext } from 'react';

// Define la estructura de datos de la compañía
export interface Company {
  id: number;
  name: string;
  identification: string;
  email?: string;
  phone?: string;
  mobile?: string;
  fiscal_address?: string;
}

// Define la estructura del contexto
interface CompanyContextType {
  company: Company | null;
  error: string | null;
}

// Crea el contexto
export const CompanyContext = createContext<CompanyContextType>({
  company: null,
  error: null,
});

// Hook personalizado para usar el contexto fácilmente
export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (context === undefined) {
    throw new Error('useCompany debe ser usado dentro de un CompanyProvider');
  }
  return context;
};
