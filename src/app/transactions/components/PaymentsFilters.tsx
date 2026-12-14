"use client";

import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { usePaymentsStore } from '@/app/store/payments/paymentsStore';
import { useCompaniesStore } from '@/app/store/companies/companiesStore';
import { IoFilterOutline, IoCloseOutline } from 'react-icons/io5';
import DateRangeSelectorPay from './DateRangeSelectorPay';

interface PaymentsFiltersProps {
  showDniFilter?: boolean;
}

const PAYMENT_METHODS = [
  { value: 'PAGOMOVIL', label: 'Pago Móvil' },
  { value: 'TRANSFERENCIA', label: 'Transferencia' },
  { value: 'PUNTO DE VENTA', label: 'Punto de venta' },
  { value: 'VPOS TDD', label: 'Vpos TDD' },
  { value: 'VPOS TDC', label: 'Vpos TDC' },
  { value: 'ZELLE', label: 'Zelle' },
];

const STATUS_OPTIONS = [
  { value: 1, label: 'Activo' },
  { value: 0, label: 'Inactivo' },
];

const PaymentsFilters: React.FC<PaymentsFiltersProps> = ({ showDniFilter = true }) => {
  const { filters, setFilter, clearFilters, selectedCompanyRif, setSelectedCompanyRif } = usePaymentsStore();
  const { companies } = useCompaniesStore();
  const [referenceInput, setReferenceInput] = React.useState(filters.reference || '');
  
  const handlePaymentMethodChange = (value: string) => {
    setFilter('payment_method', value === 'all' ? null : value);
  };
  
  const handleStatusChange = (value: string) => {
    if (value === 'all') {
      setFilter('status', null);
    } else {
      const numericValue = parseInt(value);
      setFilter('status', numericValue);
    }
  };
  
  const handleCompanyChange = (value: string) => {
    setSelectedCompanyRif(value === 'all' ? null : value);
  };

    const handleReferenceInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setReferenceInput(e.target.value);
  };

  const handleReferenceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilter('reference', referenceInput || null);
  };

  const handleReferenceKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setFilter('reference', referenceInput || null);
    }
  };
  
  const handleClearFilters = () => {
    clearFilters();
  };

  const hasActiveFilters = !!(
    filters.start_date || 
    filters.end_date ||
    filters.payment_method || 
    filters.status !== null || 
    filters.reference ||
    (showDniFilter && selectedCompanyRif)
  );
  
  return (
    <div >
      {/* Header del filtro */}
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <IoFilterOutline className="text-green-600 text-lg" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Filtros de Búsqueda</h3>
          </div>
          {hasActiveFilters && (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleClearFilters}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 flex items-center gap-2"
            >
              <IoCloseOutline className="text-lg" />
              Limpiar Filtros
            </Button>
          )}
        </div>
      </div>

      {/* Contenido de filtros */}
      <div className="p-2">
        {/* SOLAMENTE EL GRID - sin filtros fuera de él */}
        <div className="flex flex-col md:flex-row lg:flex-row gap-8  justify-between ">
          
          {/* Filtro de compañía DENTRO del grid */}
          {showDniFilter && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Compañía
              </label>
              <Select onValueChange={handleCompanyChange} value={selectedCompanyRif || 'all'}>
                <SelectTrigger className="w-full h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                  <SelectValue placeholder="Seleccionar compañía" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    <span className="font-medium">Todas las compañías</span>
                  </SelectItem>
                  {companies.map(company => (
                    <SelectItem key={company.id} value={company.identification}>
                      {company.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          
          {/* Filtro de fecha */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Rango de Fechas
            </label>
            <DateRangeSelectorPay />
          </div>
          
          {/* Filtro de método de pago */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Método de Pago
            </label>
            <Select 
              value={filters.payment_method || 'all'} 
              onValueChange={handlePaymentMethodChange}
            >
              <SelectTrigger className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg">
                <SelectValue placeholder="Seleccionar método" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <span className="font-medium">Todos los métodos</span>
                </SelectItem>
                {PAYMENT_METHODS.map(method => (
                  <SelectItem key={method.value} value={method.value}>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        method.value === 'PAGOMOVIL' ? 'bg-green-500' : 'bg-blue-500'
                      }`} />
                      {method.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Filtro de referencia */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Referencia
            </label>
            <form onSubmit={handleReferenceSubmit}>
              <Input
                type="text"
                placeholder="Buscar por referencia."
                value={referenceInput}
                onChange={handleReferenceInputChange}
                onKeyDown={handleReferenceKeyDown}
                className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
              />
            </form>
          </div>
          
          {/* Filtro de estado */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Estado
            </label>
            <Select 
              value={filters.status === 1 ? '1' : filters.status === 0 ? '0' : 'all'} 
              onValueChange={handleStatusChange}
            >
              <SelectTrigger className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg">
                <SelectValue placeholder="Seleccionar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <span className="font-medium">Todos los estados</span>
                </SelectItem>
                {STATUS_OPTIONS.map(status => (
                  <SelectItem key={status.value} value={status.value.toString()}>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        status.value === 1 ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      {status.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Indicadores de filtros activos */}
        {hasActiveFilters && (
          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600 font-medium">Filtros activos:</span>
              {filters.start_date && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Fecha: {filters.start_date}
                </span>
              )}
              {filters.end_date && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Fecha: {filters.end_date}
                </span>
              )}
              {filters.reference && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  Referencia: {filters.reference}
                </span>
              )}
              {filters.payment_method && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {PAYMENT_METHODS.find(m => m.value === filters.payment_method)?.label}
                </span>
              )}
              {filters.status !== null && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  {STATUS_OPTIONS.find(s => s.value === filters.status)?.label}
                </span>
              )}
              {showDniFilter && selectedCompanyRif && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                  {companies.find(c => c.identification === selectedCompanyRif)?.name || 'Compañía'}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentsFilters;