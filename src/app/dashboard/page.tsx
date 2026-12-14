"use client";

import React, { useEffect } from 'react';
import { IoWalletOutline } from 'react-icons/io5';
import StatCard from './components/Stats/StatCard';
import ActivityChart from './components/Charts/ActivityChart';
import TransactionsTable from './components/Table/TransactionsTable';
import ServiceList from './components/ServiceList/ServiceList';
import DateRangeSelector from './components/calendar/DateRangeSelector';
import { useDashboardStore } from '@/app/store/dashboard/dashboardStore';
import { useStatsStore } from '@/app/store/dashboard/statsStore';
import { useCompaniesStore } from '@/app/store/companies/companiesStore';
import { useTransactionsStore } from '@/app/store/transactions/transactionsStore';
import { useAuth } from '@/app/context/auth-context';
import { useAuthStore } from "@/app/store/authStore";

const DashboardPage = () => {
  const { dataStats, setDataStats } = useDashboardStore();
  const { stats, snpStats, fetchSnpStats, fetchStats } = useStatsStore();
  const { companies, fetchCompanyInfo } = useCompaniesStore();
  const { transactions, fetchTransactionsAll, fetchTransactionsCompany } = useTransactionsStore();
  const { user } = useAuth();
  const roles = useAuthStore(state => state.roles);

  // useEffect para cargar transacciones al montar el componente
  useEffect(() => {
    const isSuperAdmin = roles?.includes('super-admin');
    
    if (isSuperAdmin) {
      // Super-admin: cargar todas las transacciones
      fetchTransactionsAll({}, { page: 1, per_page: 100 });
    } else if (user?.company_id) {
      // Usuario normal: cargar transacciones de su compañía
      fetchTransactionsCompany(user.company_id, {}, { page: 1, per_page: 100 });
    }
  }, [roles, user?.company_id, fetchTransactionsAll, fetchTransactionsCompany]);

  // useEffect para cargar stats (estadísticas para gráfico)
  useEffect(() => {
    const isSuperAdmin = roles?.includes('super-admin');
    
    if (isSuperAdmin) {
      // Super-admin: cargar stats de todas las compañías
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - 15);
      
      const startDateStr = startDate.toISOString().split('T')[0];
      const endDateStr = endDate.toISOString().split('T')[0];
      
      fetchStats(undefined, startDateStr, endDateStr); // Sin companyIds para obtener todas
    }
  }, [roles, fetchStats]);

  // useEffect para cargar SNP stats
  useEffect(() => {
    const isSuperAdmin = roles?.includes('super-admin');
    
    if (isSuperAdmin) {
      // Super-admin: cargar SNP stats de todas las compañías (sin DNI específico)
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - 15);
      
      const startDateStr = startDate.toISOString().split('T')[0];
      const endDateStr = endDate.toISOString().split('T')[0];
      
      fetchSnpStats(undefined, startDateStr, endDateStr); // Sin DNI para obtener todas
    } else if (user?.company_id) {
      // Para usuarios normales: obtener company info y cargar SNP stats
      fetchCompanyInfo(user.company_id).then((companyInfo) => {
        if (companyInfo?.identification) {
          // Obtener fechas por defecto (últimos 15 días)
          const endDate = new Date();
          const startDate = new Date();
          startDate.setDate(endDate.getDate() - 15);
          
          const startDateStr = startDate.toISOString().split('T')[0];
          const endDateStr = endDate.toISOString().split('T')[0];
          
          fetchSnpStats(companyInfo.identification, startDateStr, endDateStr);
        }
      });
    }
  }, [roles, user?.company_id, fetchCompanyInfo, fetchSnpStats]);

  useEffect(() => {
    const isSuperAdmin = roles?.includes('super-admin');

    // Verificar si hay datos filtrados (stats con fechas específicas)
    // Corregir: usar 'data' en lugar de 'dates'
    const hasFilteredStats = (stats && stats.length > 0 && stats.some(stat => 
      (stat.dates && stat.dates.length > 0) || (stat.data && stat.data.length > 0)
    )) || (snpStats && snpStats.length > 0 && snpStats.some(stat => 
      (stat.dates && stat.dates.length > 0) || (stat.data && stat.data.length > 0)
    ));


    if (hasFilteredStats) {
      // Usar datos filtrados por fechas (tanto para super-admin como usuarios normales)
      let totalTransactions = 0;

      // Procesar estadísticas de transacciones
      if (stats && stats.length > 0) {
        stats.forEach((companyStat) => {
          
          // Procesar dates si existe
          if (companyStat.dates && Array.isArray(companyStat.dates)) {
            companyStat.dates.forEach((dateEntry) => {
              const quantity = Number(dateEntry.quantity) || 0;
              totalTransactions += quantity;
            });
          }
          // Procesar data si existe (estructura diferente)
          else if (companyStat.data && Array.isArray(companyStat.data)) {
            companyStat.data.forEach((dataEntry) => {
              const quantity = Number(dataEntry.quantity) || 0;
              totalTransactions += quantity;
            });
          }
          // Si no hay dates ni data, usar los totales directos
          else if (companyStat.quantity) {
            const quantity = Number(companyStat.quantity) || 0;
            totalTransactions += quantity;
          }
        });
      }

      // Procesar estadísticas de SNP
      if (snpStats && snpStats.length > 0) {
        snpStats.forEach((snpStat) => {
          
          if (snpStat.dates && Array.isArray(snpStat.dates)) {
            snpStat.dates.forEach((dateEntry) => {
              const quantity = Number(dateEntry.quantity) || 0;
              totalTransactions += quantity;
            });
          }
          else if (snpStat.data && Array.isArray(snpStat.data)) {
            snpStat.data.forEach((dataEntry) => {
              const quantity = Number(dataEntry.quantity) || 0;
              totalTransactions += quantity;
            });
          }
        });
      }

      const updatedStats = [
        { 
          title: 'Compañías', 
          value: isSuperAdmin ? companies.length.toString() : '1', 
          subtitle: isSuperAdmin ? 'Activas' : 'Mi compañía' 
        },
        { title: 'Transacciones (Período)', value: totalTransactions.toString(), subtitle: 'Rango seleccionado' },
      ];

      setDataStats(updatedStats);

    } else if (transactions.length > 0) {
      // Fallback: usar transacciones del mes actual cuando no hay datos filtrados
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();

      const monthlyTransactions = transactions.filter((tx) => {
        const txDate = new Date(tx.initiated_at || '');
        const isCurrentMonth = txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
        
        // Solo contar transacciones completadas/exitosas
        const isCompleted = tx.status === 'completed' || tx.status === 'successful' || tx.status === 'success';
        
        return isCurrentMonth && isCompleted;
      });

      const totalTransactions = monthlyTransactions.length;
      const updatedStats = [
        { 
          title: 'Compañías', 
          value: isSuperAdmin ? companies.length.toString() : '1', 
          subtitle: isSuperAdmin ? 'Activas' : 'Mi compañía' 
        },
        { title: 'Transacciones (Mes)', value: totalTransactions.toString(), subtitle: 'Mes actual' },
      ];

      setDataStats(updatedStats);
    } else {
      // Si no hay datos, mostrar valores por defecto
      const updatedStats = [
        { 
          title: 'Compañías', 
          value: isSuperAdmin ? companies.length.toString() : '1', 
          subtitle: isSuperAdmin ? 'Activas' : 'Mi compañía' 
        },
        { title: 'Transacciones', value: '0', subtitle: 'Sin datos' },
      ];

      setDataStats(updatedStats);
    }
  }, [stats, snpStats, transactions, companies, roles, setDataStats]);

  return (
    <div className="p-6 min-h-screen font-sans">
      <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Modo demo: las estadísticas y transacciones son datos ficticios.
      </div>
      <header className="mb-6">
        <DateRangeSelector 
          isSuperAdmin={roles?.includes('super-admin')}
          userCompanyId={user?.company_id}
        />
      </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {dataStats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={<IoWalletOutline className="w-6 h-6 text-green-600" />}
            />
          ))}
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <ActivityChart
            isSuperAdmin={roles?.includes('super-admin')}
            userCompanyId={user?.company_id}
          />
        </div>
        <div className="lg:col-span-1">
          <ServiceList
            transactions={transactions}
            isSuperAdmin={roles?.includes('super-admin')}
          />
        </div>
      </div>

      <TransactionsTable />
    </div>
  );
};

export default DashboardPage;
