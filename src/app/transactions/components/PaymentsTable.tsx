"use client";
import React, { useEffect, useState } from 'react';
import { IoDownloadOutline } from 'react-icons/io5';
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/app/store/authStore";
import { useCompaniesStore } from "@/app/store/companies/companiesStore";
import { usePaymentsStore } from '@/app/store/payments/paymentsStore';
import { Spinner } from '@/components/Spinner';
import { Badge } from "@/components/ui/badge";
import PaymentsFilters from './PaymentsFilters';
import { exportPaymentsToExcel } from '@/lib/excelExport';
import TableComponent, { type valueType } from '@/components/Table';
import { PaginatorPayments } from './PaginatorPayments';
import type { SNPPayment } from '../interface/payments';

const ITEMS_PER_PAGE = 10;

// Helper para formatear el monto
const formatAmount = (amount: string): string => {
  const numericAmount = parseFloat(amount.replace(/,/g, ''));
  return `Bs. ${numericAmount.toLocaleString('es-VE', { minimumFractionDigits: 2 })}`;
};

// Helper para el color del status
const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'successful':
    case 'success':
    case 'paid':
    case 'activo':
      return 'bg-green-100 text-green-800';
    case 'pending':
    case 'pendiente':
      return 'bg-yellow-100 text-yellow-800';
    case 'failed':
    case 'rejected':
    case 'rechazado':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const PaymentsTable = () => {
  const { 
    payments, 
    isLoading, 
    error, 
    currentPage, 
    totalPages, 
    total, 
    fetchPayments,
    fetchPaymentsByCompanyRif,
    fetchAllPaymentsForExport,
    setPage,
  } = usePaymentsStore();
  
  const { user, roles } = useAuthStore();
  const { fetchCompanies, fetchCompanyInfo } = useCompaniesStore();

  const isSuperAdmin = roles?.includes('super-admin');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState({ current: 0, total: 0 });

  useEffect(() => {
    const loadInitialData = async () => {
      if (isSuperAdmin) {
        await fetchCompanies(); 
        await fetchPayments({ page: 1, per_page: ITEMS_PER_PAGE });
      } else if (user?.company_id) {
        const company = await fetchCompanyInfo(user.company_id);
        if (company && company.identification) {
          await fetchPaymentsByCompanyRif(company.identification, { page: 1, per_page: ITEMS_PER_PAGE });
        }
      }
    };
    loadInitialData();
  }, [roles, user, fetchCompanies, fetchPayments, fetchCompanyInfo, fetchPaymentsByCompanyRif, isSuperAdmin]);

  const handlePageChange = (page: number) => {
    setPage(page);
  };

  // Función para exportar todos los pagos filtrados
  const handleExportExcel = async () => {
    setIsExporting(true);
    setExportProgress({ current: 0, total: 0 });
    
    try {
      // Calcular páginas aproximadas para mostrar progreso
      const estimatedPages = Math.ceil(total / 100);
      setExportProgress({ current: 0, total: estimatedPages });
      
      const allPayments = await fetchAllPaymentsForExport(undefined, (current, pageCount) => {
        setExportProgress({ current, total: pageCount });
      });
      exportPaymentsToExcel(allPayments);
    } catch (error) {
      console.error('Error al exportar pagos:', error);
      // Aquí podrías mostrar un toast de error si tienes uno configurado
    } finally {
      setIsExporting(false);
      setExportProgress({ current: 0, total: 0 });
    }
  };

  const columns: valueType<SNPPayment>[] = [
    { name: 'Compañía', value: 'company' },
    { name: 'Banco Origen', value: 'bank_origin' },
    { name: 'Banco Destino', value: 'bank_destiny' },
    { name: 'Numero de cuenta', value: 'account_number' },
    { name: 'Referencia', value: 'reference' },
    {
      name: 'Método',
      value: (payment) => (
        <Badge variant="outline" className="text-xs">
          {payment.payment_method}
        </Badge>
      ),
    },
    { name: 'Fecha', value: 'date' },
    {
      name: 'Estado',
      value: (payment) => (
        <Badge className={getStatusColor(payment.status)}>
          {payment.status}
        </Badge>
      ),
    },
    {
      name: 'Monto',
      value: (payment) => (
        <span className="font-medium">{formatAmount(payment.amount)}</span>
      ),
    },
  ];

  return (
    <div className="">
      {/* Header con botón de exportación */}
      <div className="flex justify-end items-center">
        <Button
          onClick={handleExportExcel}
          variant="outline"
          size="sm"
          className="flex items-center gap-2 min-w-[200px]"
          disabled={isLoading || total === 0 || isExporting}
        >
          {isExporting ? (
            <>
              <Spinner />
              <span className="text-xs">
                {exportProgress.total > 0
                  ? `Exportando ${exportProgress.current}/${exportProgress.total}...`
                  : 'Exportando...'}
              </span>
            </>
          ) : (
            <>
              <IoDownloadOutline className="h-4 w-4" />
              Exportar Excel ({total} registros)
            </>
          )}
        </Button>
      </div>

      {/* Componente de filtros */}
      <PaymentsFilters showDniFilter={isSuperAdmin} />
      {error && (
        <p role="alert" className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      
      <TableComponent
        data={payments}
        columns={columns}
        isLoading={isLoading}
        Paginator={
          <PaginatorPayments
            count={total}
            currentPage={currentPage}
            totalPages={totalPages}
            setPage={handlePageChange}
          />
        }
      />
    </div>
  );
};

export default PaymentsTable;
