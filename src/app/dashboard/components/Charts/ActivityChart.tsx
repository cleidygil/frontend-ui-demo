"use client"

import { useMemo, useState, useEffect } from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltipContent, ChartLegendContent } from "@/components/ui/chart";
import { useStatsStore, CompanyStats } from '@/app/store/dashboard/statsStore';
import { useCompaniesStore } from '@/app/store/companies/companiesStore';
import { useTransactionsStore } from '@/app/store/transactions/transactionsStore';
import { usePaymentsStore } from '@/app/store/payments/paymentsStore';
import { Spinner } from '@/components/Spinner';

interface ActivityChartProps {
  /** Indica si el usuario logeado posee el rol super-admin */
  isSuperAdmin?: boolean;
  /** Company ID del usuario (para usuarios no super-admin) */
  userCompanyId?: string;
  /** RIF de la compañía del usuario (para filtrar SNP payments) */
  userCompanyRif?: string;
}

// Paleta básica (se reutiliza cíclicamente si hay muchas compañías)
const COLOR_PALETTE = [
  "#03FF3EFF",
  "#1302FCFF", 
  "#E91001FF",
  "#FFE607FF",
  "#5610D6FF",
  "#17A2B8",
  "#FD7E14",
  "#20C997",
  "#6610F2",
];

const ActivityChart = ({ isSuperAdmin = false, userCompanyId, userCompanyRif }: ActivityChartProps) => {
  // Para super-admin: usar statsStore con estadísticas combinadas
  const { 
    stats, 
    snpStats, 
    isLoading: statsLoading, 
    isLoadingSnp: snpStatsLoading,
    error: statsError, 
    snpError: snpStatsError,
    selectedCompanyId, 
    fetchCombinedStats,
    setSelectedCompany
  } = useStatsStore();
  const { companies, fetchCompanies, fetchCompanyInfo } = useCompaniesStore();
  
  // Para usuarios no super-admin: usar transactionsStore y paymentsStore (fallback)
  const { transactions } = useTransactionsStore();
  const { payments } = usePaymentsStore();
  
  const [onlyCurrentMonth] = useState(false);
  const [companyRif, setCompanyRif] = useState<string | null>(userCompanyRif || null);

  // Obtener RIF de la compañía si no se proporciona
  useEffect(() => {
    if (!isSuperAdmin && userCompanyId && !companyRif) {
      fetchCompanyInfo(userCompanyId).then((companyInfo) => {
        if (companyInfo?.identification) {
          setCompanyRif(companyInfo.identification);
        }
      });
    }
  }, [userCompanyId, isSuperAdmin]);

  // Cargar datos iniciales
  useEffect(() => {
    // Generar fechas por defecto (últimos 15 días)
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 15);
    
    const formatDate = (date: Date) => date.toISOString().split('T')[0];
    const defaultStartDate = formatDate(startDate);
    const defaultEndDate = formatDate(endDate);

    if (isSuperAdmin) {
      fetchCompanies(); // Para el select de compañías
      // Cargar estadísticas combinadas (transacciones + SNP) con fechas por defecto
      fetchCombinedStats(undefined, undefined, defaultStartDate, defaultEndDate);
    } else if (userCompanyId) {
      // Para usuarios no super-admin, también usar endpoints de estadísticas
      // Primero obtener el RIF de la compañía si no lo tenemos
      if (companyRif) {
        fetchCombinedStats(userCompanyId, companyRif, defaultStartDate, defaultEndDate);
      } else {
        // Si no tenemos el RIF, obtenerlo primero
        fetchCompanyInfo(userCompanyId).then((companyInfo) => {
          if (companyInfo?.identification) {
            setCompanyRif(companyInfo.identification);
            fetchCombinedStats(userCompanyId, companyInfo.identification, defaultStartDate, defaultEndDate);
          }
        });
      }
    }
  }, [isSuperAdmin, userCompanyId, fetchCompanies, fetchCombinedStats, fetchCompanyInfo]);

  // Procesar datos según el tipo de usuario
  const processedStats = useMemo(() => {

    // Ahora tanto super-admin como usuarios normales usan la misma lógica de estadísticas
    // Crear un mapa para combinar estadísticas por compañía
    const statsMap = new Map<string, CompanyStats>();
    
    // Procesar estadísticas de transacciones
    if (stats && Array.isArray(stats)) {
      stats.forEach(companyStat => {
        statsMap.set(companyStat.company_id, {
          ...companyStat,
          dates: companyStat.dates || companyStat.data || []
        });
      });
    }
    
    // Procesar estadísticas de pagos SNP como líneas separadas
    if (snpStats && Array.isArray(snpStats)) {
      const limitedSnpStats = isSuperAdmin && !selectedCompanyId 
      ? snpStats
          .sort((a, b) => (b.total_amount || 0) - (a.total_amount || 0))
          // Limitar a 2 compañías (SNP)
          .slice(0, 2)
      : snpStats;
      limitedSnpStats.forEach(snpStat => {
        // Crear entrada separada para SNP con nombre distintivo
        const snpKey = `SNP-${snpStat.company_name}`;
        statsMap.set(snpKey, {
          company_id: snpKey,
          company_name: `SNP (${snpStat.company_name})`,
          quantity: snpStat.total_quantity || 0,
          total: snpStat.total_amount || 0,
          dates: snpStat.dates || [],
          data: snpStat.dates || []
        });
      });
    }
    
    const result = Array.from(statsMap.values());
    
    // Si no hay datos de estadísticas y no somos super-admin, usar fallback con datos individuales
    if (result.length === 0 && !isSuperAdmin && (transactions?.length > 0 || payments?.length > 0)) {
      // Lógica de fallback (la anterior)
      const dateMap = new Map<string, { quantity: number; total: number }>();
      
      // Procesar transacciones normales
      if (transactions && transactions.length > 0) {
        transactions.forEach(tx => {
          if (tx.initiated_at && tx.amount) {
            const date = new Date(tx.initiated_at).toISOString().split('T')[0];
            const existing = dateMap.get(date) || { quantity: 0, total: 0 };
            dateMap.set(date, {
              quantity: existing.quantity + 1,
              total: existing.total + Number(tx.amount)
            });
          }
        });
      }
      
      // Procesar pagos SNP
      if (payments && payments.length > 0) {
        payments.forEach(payment => {
          if (payment.date && payment.amount) {
            // Convertir fecha de formato DD-MM-YYYY a YYYY-MM-DD
            const dateParts = payment.date.split('-');
            if (dateParts.length === 3) {
              const date = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
              const existing = dateMap.get(date) || { quantity: 0, total: 0 };
              dateMap.set(date, {
                quantity: existing.quantity + 1,
                total: existing.total + Number(payment.amount)
              });
            }
          }
        });
      }
      
      const fallbackDates = Array.from(dateMap.entries()).map(([date, data]) => ({
        date,
        quantity: data.quantity,
        total: data.total,
        amount: data.total
      }));
      
      return [{
        company_id: 'fallback',
        company_name: 'Actividad General',
        quantity: fallbackDates.reduce((sum, d) => sum + d.quantity, 0),
        total: fallbackDates.reduce((sum, d) => sum + d.total, 0),
        dates: fallbackDates,
        data: fallbackDates
      }];
    }
    
    return result;
  }, [isSuperAdmin, stats, snpStats, transactions, payments, userCompanyId]);

  // Filtrar datos por mes actual si está activado
  const filteredStats = useMemo(() => {
    
    if (!processedStats || !Array.isArray(processedStats)) return [];
    if (!onlyCurrentMonth) return processedStats;
    
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    
    return processedStats.map(companyStat => {
      
      const filteredDates = companyStat.dates && Array.isArray(companyStat.dates) 
        ? companyStat.dates.filter(dateEntry => {
            const date = new Date(dateEntry.date);
            const isCurrentMonth = date.getMonth() === currentMonth && date.getFullYear() === currentYear;
            return isCurrentMonth;
          })
        : [];
      
      
      return {
        ...companyStat,
        dates: filteredDates
      };
    }).filter(companyStat => {
      const hasData = companyStat.dates.length > 0;
      return hasData;
    });
  }, [processedStats, onlyCurrentMonth]);

  // Determinar estado de loading y error
  const isLoading = isSuperAdmin 
    ? statsLoading || snpStatsLoading
    : statsLoading || snpStatsLoading;
    
  const error = isSuperAdmin 
    ? statsError || snpStatsError
    : statsError || snpStatsError;

  // Manejar selección de compañía para super-admin
  const handleCompanyChange = (companyId: string) => {
    if (companyId === 'all') {
      setSelectedCompany(null);
      fetchCombinedStats(); // Cargar todas las compañías
    } else {
      setSelectedCompany(companyId);
      // Buscar el DNI de la compañía seleccionada
      const selectedCompany = companies.find(c => c.id === companyId);
      if (selectedCompany?.identification) {
        fetchCombinedStats(companyId, selectedCompany.identification);
      }
    }
  };

  // Construir config dinámico y datos del chart
  const { chartData, chartConfig } = useMemo(() => {
  
    if (!filteredStats || filteredStats.length === 0) {      return { chartData: [], chartConfig: {} as ChartConfig };
    }

    // 1. Generar config: un color por compañía
    const config: ChartConfig = filteredStats.reduce((acc, companyStat, idx) => {
      acc[companyStat.company_name] = {
        label: `${companyStat.company_name}`,
        color: COLOR_PALETTE[idx % COLOR_PALETTE.length], // Usar colores diferentes para cada compañía
      };
      return acc;
    }, {} as ChartConfig);


    // 2. Crear mapa de fechas únicas
    const allDates = new Set<string>();
    filteredStats.forEach(companyStat => {
      if (companyStat.dates && Array.isArray(companyStat.dates)) {
        companyStat.dates.forEach(dateEntry => {
          if (dateEntry.date) {
            allDates.add(dateEntry.date);
          }
        });
      }
    });


    // 3. Construir datos del chart
    const chartData = Array.from(allDates)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
      .map(date => {
        const dataPoint: Record<string, string | number> = {
          date: new Date(date).toLocaleDateString("es-VE", {
            day: "2-digit",
            month: "short",
          })
        };
        
        
        // Agregar datos de cada compañía para esta fecha
        filteredStats.forEach(companyStat => {
          const dateEntry = companyStat.dates && Array.isArray(companyStat.dates) 
            ? companyStat.dates.find(d => d.date === date)
            : null;
          
          
          // Para SNP, usar 'amount' en lugar de 'total'
          let value = 0;
          if (dateEntry) {
            if (companyStat.company_name.startsWith('SNP')) {
              // SNP usa 'amount' en lugar de 'total'
              value = Number(dateEntry.amount) || Number(dateEntry.total) || 0;
            } else {
              // Transacciones normales usan 'total'
              value = Number(dateEntry.total) || 0;
            }
          } 
          
          dataPoint[companyStat.company_name] = value;
        });
        
        return dataPoint;
      });


    return { chartData, chartConfig: config };
  }, [filteredStats]);

  if (error) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-[300px]">
          <p className="text-red-500">Error: {error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <CardTitle>Actividad de Transacciones</CardTitle>
          <CardDescription>Estadísticas de transacciones diarias por compañía</CardDescription>

        </div>
        
        {/* Controles */}
        <div className="flex w-full items-center gap-2 sm:w-auto">
          {/* Select de compañías (solo para super-admin) */}
          {isSuperAdmin && (
            <select
              value={selectedCompanyId || 'all'}
              onChange={(e) => handleCompanyChange(e.target.value)}
              className="w-full rounded-full border border-gray-300 bg-white px-3 py-1 text-xs sm:w-auto"
            >
              <option value="all">Selecciona la compañia</option>
              {companies.map(company => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[300px] w-full sm:h-[250px]">
          {isLoading ? (
            <Spinner />
          ) : !chartData ? (
            <div className="flex items-center justify-center h-full min-h-[250px]">
            </div>
          ) : chartData.length > 0 ? (
            <AreaChart data={chartData}>
              {/* Definir gradientes por compañía */}
              {Object.entries(chartConfig).map(([rawKey, cfg]) => {
                const safeKey = rawKey.replace(/[^a-zA-Z0-9_-]/g, "_");
                return (
                  <defs key={`def-${safeKey}`}>
                    <linearGradient id={`fill-${safeKey}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={cfg.color} stopOpacity={0.5} />
                      <stop offset="95%" stopColor={cfg.color} stopOpacity={0.2} />
                    </linearGradient>
                  </defs>
                );
              })}
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tick={{ fontSize: 12 }}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(value) =>
                  new Intl.NumberFormat("es-VE", {
                    notation: "compact",
                    compactDisplay: "short",
                  }).format(value as number)
                }
              />
              <Tooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="dot"
                    formatter={(value) =>
                      new Intl.NumberFormat("es-VE", {
                        style: "currency",
                        currency: "VES",
                      }).format(value as number)
                    }
                  />
                }
              />
              <Legend
                content={
                  <ChartLegendContent className="grid w-full grid-cols-2 justify-items-start gap-x-3 px-2 text-xs sm:flex sm:w-auto sm:justify-center sm:gap-4" />
                }
              />
              {/* Renderizar una <Area> por compañía */}
              {Object.entries(chartConfig).map(([rawKey, cfg]) => {
                const safeKey = rawKey.replace(/[^a-zA-Z0-9_-]/g, "_");
                return (
                  <Area
                    key={rawKey}
                    dataKey={rawKey}
                    type="monotone"
                    stroke={cfg.color}
                    fill={`url(#fill-${safeKey})`}
                    animationDuration={400}
                  />
                );
              })}
            </AreaChart>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[250px]">
              <p className="text-gray-500">No hay datos disponibles</p>
            </div>
          )}
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default ActivityChart;
