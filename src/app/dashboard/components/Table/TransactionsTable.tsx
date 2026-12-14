"use client";
import React, { useState, useEffect, useMemo } from 'react';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCompaniesStore } from '@/app/store/companies/companiesStore';
import { useAuthStore } from "@/app/store/authStore";
import { useAuth } from '@/app/context/auth-context';
import { useStatsStore } from '@/app/store/dashboard/statsStore';
import { useTransactionsStore } from '@/app/store/transactions/transactionsStore';
import { useUsdRate } from '@/app/context/ExchangeRateContext';
import { Spinner } from '@/components/Spinner';

const ITEMS_PER_PAGE = 5;

interface TransactionSummary {
    company_id: string;
    company_name: string;
    quantity: number;
    total: number;
    service_name: string;
}

// --- Helper para la paginación (sin cambios) ---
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

const TransactionsTable = () => {
    const { user } = useAuth();
    const isAuthenticated = Boolean(user);
    const companyId = user?.company_id;
    const { rate } = useUsdRate();
    const { fetchCompanyById } = useCompaniesStore();
    const roles = useAuthStore(state => state.roles);
    const { snpStats, fetchSnpStats, isLoadingSnp, startDate, endDate } = useStatsStore();
    const [currentPage, setCurrentPage] = useState(1);
    const {
        transactions,
        fetchTransactionsAll,
        fetchTransactionsCompany,
        isLoading: isLoadingTransactions,
        error: transactionsError,
    } = useTransactionsStore();

    useEffect(() => {
        const loadData = async () => {
            if (!isAuthenticated) return;

            const isSuperAdmin = roles?.includes('super-admin');

            if (isSuperAdmin) {
                await Promise.all([
                    fetchTransactionsAll({}, { page: 1, per_page: 100 }),
                    fetchSnpStats(),
                ]);
            } else if (companyId) {
                const company = await fetchCompanyById(companyId);
                const requests = [
                    fetchTransactionsCompany(companyId, {}, { page: 1, per_page: 100 }),
                ];
                if (company?.identification) {
                    requests.push(fetchSnpStats(company.identification));
                }
                await Promise.all(requests);
            }
        };

        loadData();
    }, [
        isAuthenticated,
        companyId,
        roles,
        fetchTransactionsAll,
        fetchTransactionsCompany,
        fetchCompanyById,
        fetchSnpStats,
    ]);

    const combinedData = useMemo(() => {
        const transactionSummaries = new Map<string, TransactionSummary>();

        transactions.forEach((transaction) => {
            const transactionDate = transaction.initiated_at?.slice(0, 10);
            if (
                (startDate && (!transactionDate || transactionDate < startDate)) ||
                (endDate && (!transactionDate || transactionDate > endDate))
            ) {
                return;
            }

            const companyName = transaction.company_name || 'N/A';
            const companyId = transaction.company_id || companyName;
            const serviceName = transaction.service_name || 'Débito inmediato';
            const key = `${companyId}:${serviceName}`;
            const summary = transactionSummaries.get(key);
            const amount = Number(transaction.amount) || 0;

            if (summary) {
                summary.quantity += 1;
                summary.total += amount;
            } else {
                transactionSummaries.set(key, {
                    company_id: companyId,
                    company_name: companyName,
                    quantity: 1,
                    total: amount,
                    service_name: serviceName,
                });
            }
        });

        const combined: TransactionSummary[] = [...transactionSummaries.values()];
        snpStats.forEach((snpStat) => {
            combined.push({
                company_id: snpStat.company_id,
                company_name: snpStat.company_name,
                quantity: snpStat.total_quantity,
                total: snpStat.total_amount,
                service_name: 'SNP (Pagos)',
            });
        });

        return combined.sort((a, b) => (b.total || 0) - (a.total || 0));
    }, [transactions, snpStats, startDate, endDate]);

    const totalPages = Math.ceil(combinedData.length / ITEMS_PER_PAGE);
    const currentItems = combinedData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
    const paginationRange = getPaginationRange(totalPages, currentPage) || [];


    if (isLoadingTransactions || isLoadingSnp) {
        return (
            <div className="flex justify-center items-center p-10">
                <Spinner />
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-1">Transacciones y Pagos por Servicio</h3>
            <p className="text-sm text-gray-600 mb-3">Se muestran las transacciones regulares y pagos SNP realizados en el rango de fechas seleccionado</p>
            <Table>
                <TableHeader>
                    <TableRow className="bg-green-500 hover:bg-green-600 text-white font-medium uppercase">
                        <TableHead className="text-white font-semibold">Compañía</TableHead>
                        <TableHead className="text-white font-semibold">Servicio</TableHead>
                        <TableHead className="text-white font-semibold text-right">Transacciones</TableHead>
                        <TableHead className="text-white font-semibold text-right">Total Bs.</TableHead>
                        <TableHead className="text-white font-semibold text-right">Total USD</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {currentItems.length > 0 ? currentItems.map((company, index) => (
                        <TableRow key={`${company.company_id}-${company.service_name}-${index}`} className="hover:bg-gray-50 border-b">
                            <TableCell className="font-medium">{company.company_name || 'N/A'}</TableCell>
                            <TableCell className="font-medium">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    company.service_name === 'SNP (Pagos)' 
                                        ? 'bg-blue-100 text-blue-800' 
                                        : company.service_name?.includes('Debito') 
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-gray-100 text-gray-800'
                                }`}>
                                    {company.service_name || 'N/A'}
                                </span>
                            </TableCell>
                            <TableCell className="text-right">{company.quantity || 0}</TableCell>
                            <TableCell className="text-right">
                                {(company.total || 0).toLocaleString('es-VE', { minimumFractionDigits: 2 })} Bs.
                            </TableCell>
                            <TableCell className="text-right">
                                {rate && company.total ? 
                                    ((company.total || 0) / parseFloat(rate)).toLocaleString('en-US', { style: 'currency', currency: 'USD' }) 
                                    : '$0.00'
                                }
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={5} className="py-8 text-center text-gray-500">
                                {transactionsError || 'No hay transacciones para mostrar en este período.'}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                <p>Total de items: {combinedData.length}</p>
                
                {totalPages > 1 && (
                    <div className="flex items-center justify-center space-x-1 bg-gray-100 rounded-full p-1">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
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
                                    onClick={() => setCurrentPage(page)}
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
                            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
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

export default TransactionsTable;
