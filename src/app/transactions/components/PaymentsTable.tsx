"use client";
import React, { useEffect, useState } from 'react';
import { IoChevronBack, IoChevronForward, IoDownloadOutline } from 'react-icons/io5';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/app/store/authStore";
import { useCompaniesStore } from "@/app/store/companies/companiesStore";
import { usePaymentsStore } from '@/app/store/payments/paymentsStore';
import { Spinner } from '@/components/Spinner';
import { Badge } from "@/components/ui/badge";
import PaymentsFilters from './PaymentsFilters';
import { exportPaymentsToExcel } from '@/lib/excelExport';

const ITEMS_PER_PAGE = 10;

// Helper para formatear el monto
const formatAmount = (amount: string): string => {
  const numericAmount = parseFloat(amount.replace(/,/g, ''));
  return `Bs. ${numericAmount.toLocaleString('es-VE', { minimumFractionDigits: 2 })}`;
};

// Helper para el color del status
const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'activo':
      return 'bg-green-100 text-green-800';
    case 'pendiente':
      return 'bg-yellow-100 text-yellow-800';
    case 'rechazado':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

// Helper para la paginación
const getPaginationRange = (totalPages: number, currentPage: number, siblingCount: number = 1) => {
  const totalPageNumbers = siblingCount + 5;

  if (totalPageNumbers >= totalPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

  const shouldShowLeftDots = leftSiblingIndex > 2;
  const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

  if (!shouldShowLeftDots && shouldShowRightDots) {
    const leftItemCount = 3 + 2 * siblingCount;
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
    return [...leftRange, '...', totalPages];
  }

  if (shouldShowLeftDots && !shouldShowRightDots) {
    const rightItemCount = 3 + 2 * siblingCount;
    const rightRange = Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + i + 1);
    return [1, '...', ...rightRange];
  }

  if (shouldShowLeftDots && shouldShowRightDots) {
    const middleRange = Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i);
    return [1, '...', ...middleRange, '...', totalPages];
  }
  return [];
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

  // Paginación
  const paginationRange = getPaginationRange(totalPages, currentPage);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center p-10">
        <Spinner />
      </div>
    );
  }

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
      
      <Table>
        <TableHeader>
          <TableRow className="bg-green-500 hover:bg-green-600">
            <TableHead className="text-white font-semibold">Compañía</TableHead>
            <TableHead className="text-white font-semibold">Banco Origen</TableHead>
            <TableHead className="text-white font-semibold">Banco Destino</TableHead>
            <TableHead className="text-white font-semibold">Numero de cuenta</TableHead>
            <TableHead className="text-white font-semibold">Referencia</TableHead>
            <TableHead className="text-white font-semibold">Método</TableHead>
            <TableHead className="text-white font-semibold">Fecha</TableHead>
            <TableHead className="text-white font-semibold">Estado</TableHead>
            <TableHead className="text-white font-semibold text-right">Monto</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment, index) => (
            <TableRow key={`${payment.reference}-${index}`} className="hover:bg-gray-50 border-b">
              <TableCell className="font-medium">{payment.company}</TableCell>
              <TableCell>{payment.bank_origin}</TableCell>
              <TableCell>{payment.bank_destiny}</TableCell>
              <TableCell>{payment.account_number}</TableCell>
              <TableCell className="font-mono text-sm">{payment.reference}</TableCell>
              <TableCell>
                <Badge variant="outline" className="text-xs">
                  {payment.payment_method}
                </Badge>
              </TableCell>
              <TableCell>{payment.date}</TableCell>
              <TableCell>
                <Badge className={getStatusColor(payment.status)}>
                  {payment.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-medium">
                {formatAmount(payment.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
        <p>Total de pagos: {total}</p>
        
        {totalPages > 1 && (
          <div className="flex items-center justify-center space-x-1 bg-gray-100 rounded-full p-1">
            <button
              onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 text-gray-500 hover:text-black disabled:opacity-50"
            >
              <IoChevronBack className="h-5 w-5" />
            </button>

            {paginationRange.map((page, index) => {
              if (typeof page === 'string') {
                return <span key={`dots-${index}`} className="w-8 h-8 flex items-center justify-center">...</span>;
              }
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-8 h-8 flex items-center justify-center text-sm font-medium rounded-full transition-colors ${
                    currentPage === page 
                    ? 'bg-green-500 text-white shadow-md' 
                    : 'text-gray-700 hover:bg-green-100'
                  }`}
                >
                  {page}
                </button>
              );
            })}
            
            <button
              onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 text-gray-500 hover:text-black disabled:opacity-50"
            >
              <IoChevronForward className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentsTable;
