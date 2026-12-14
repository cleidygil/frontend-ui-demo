"use client";

import { EnrichedTransaction, useTransactionsStore } from "@/app/store/transactions/transactionsStore";
import * as React from "react";
import { useAuth } from "@/app/context/auth-context";
import StatCard from "@/app/dashboard/components/Stats/StatCard";
import { IoWalletOutline } from "react-icons/io5";
import TableComponent, { valueType } from "@/components/Table";
import { PaginatorPayments } from "../components/PaginatorPayments";
import { useUsdRate } from "@/app/context/ExchangeRateContext";
import moment from "moment";



interface Stats { 
  title: string;
  value: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

const ListTransactionsPage = () => {
  const { user } = useAuth();
  const { 
    transactions, 
    fetchTransactionsCompany, 
    fetchTransactionsAll, 
    count, 
    isLoading, 
    page: currentPage, 
    totalPages 
  } = useTransactionsStore();
  const { rate } = useUsdRate();
  
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState(""); // Filtro por defecto: solo exitosas
  const limit = 10; // O podría venir del store si es dinámico

  const [dataStats, setDataStats] = React.useState<Stats[]>([
    { title: "Procesadas", value: "0" },
    { title: "Válidas", value: "0" },
    { title: "No Asociadas", value: "0" },
    { title: "Acumulado", value: "0,00 VES", subtitle: "$0.00" },
  ]);

  // Cargar datos iniciales o cuando cambia la búsqueda o filtro de status
  React.useEffect(() => {
    if (!user) return;

    const pagination = { page: 1, per_page: limit };
    const filters: Record<string, string> = {};
    
    if (search) filters.search = search;
    if (statusFilter && statusFilter !== "all") {
      filters.status = statusFilter;
    }

    const fetchData = async () => {
      try {
        if (user.company_id) {
          await fetchTransactionsCompany(user.company_id, filters, pagination);
        } else {
          await fetchTransactionsAll(filters, pagination);
        }
      } catch (error) {
        console.error('[Page] Error fetching data:', error);
      }
    };

    fetchData();
  }, [search, statusFilter, user, fetchTransactionsAll, fetchTransactionsCompany]);

  const handlePageChange = (newPage: number) => {
    if (!user) return;
    const pagination = { page: newPage, per_page: limit };
    const filters: Record<string, string> = {};
    
    if (search) filters.search = search;
    if (statusFilter && statusFilter !== "all") {
      filters.status = statusFilter;
    }

    if (user.company_id) {
      fetchTransactionsCompany(user.company_id, filters, pagination);
    } else {
      fetchTransactionsAll(filters, pagination);
    }
  };

  // Recargar datos sin cambiar página
  const handleReload = () => {
    handlePageChange(1); // Vuelve a la primera página
  };
 

  // Calcular estadísticas cuando cambian las transacciones o el rate
  React.useEffect(() => {
    if (transactions.length === 0) return;

    const procesadas = transactions.length;
    const validas = transactions.filter(
      (tx) => tx.status === "successful" || tx.status === "paid"
    ).length;
    const noAsociadas = procesadas - validas;
    const acumulado = transactions
      .filter((tx) => tx.status === "successful" || tx.status === "paid")
      .reduce((sum, tx) => sum + (tx.amount || 0), 0);

    const formattedAccumulated = new Intl.NumberFormat("es-VE", {
      style: "currency",
      currency: "VES",
    }).format(acumulado);

    let formattedUSD = "$0.00";
    if (rate) {
      const numericRate = parseFloat(rate);
      if (numericRate > 0) {
        const accumulatedInUSD = acumulado / numericRate;
        formattedUSD = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(accumulatedInUSD);
      }
    }

    setDataStats([
      { title: "Procesadas", value: procesadas.toString() },
      { title: "Válidas", value: validas.toString() },
      { title: "No Asociadas", value: noAsociadas.toString() },
      { title: "Acumulado", value: formattedAccumulated, subtitle: formattedUSD },
    ]);
  }, [transactions, rate]);

  const columns: valueType[] = [
    { name: "Compañía", value: "company_name" },
    { name: "Banco Destino", value: "bank_name" },
    { name: "Referencia", value: "external_reference" },
    { name: "Descripción", value: "description" },
    { name: "Servicio", value: "service_name" },
    {
      name: "Fecha",
      value: (item: EnrichedTransaction) => moment(item.initiated_at).format("DD/MM/YYYY"),
    },
    {
      name: "Estado",
      value: (item: EnrichedTransaction) => (
        <span
          className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${
            item.status === "successful"
              ? "bg-green-100 text-green-800"
              : item.status === "pending"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {item.status === "successful"
            ? "Completado"
            : item.status === "pending"
            ? "Pendiente"
            : item.status === "failed"
            ? "Fallido"
            : item.status}
        </span>
      ),
    },
    {
      name: "Monto",
      value: (item: EnrichedTransaction) => Number(item.amount ?? 0).toFixed(2),
    },
    {
      name: "Acción",
      value: () => (
        <button className="text-gray-500 hover:text-gray-700">
          <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      ),
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm ">
      {/* Estadísticas */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Transacciones</h1>
        <p className="text-gray-600 mt-2">Lista de transacciones procesadas </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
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

      {/* Barra de búsqueda y acciones */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative w-full sm:max-w-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar transacción..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-gray-300 rounded-md py-2 pl-3 pr-10 text-sm"
          >
            <option value="all">Todos</option>
            <option value="successful">Exitosas</option>
            <option value="pending">Pendientes</option>
            <option value="failed">Fallidas</option>
          </select>
          <button
            onClick={handleReload}
            className="border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 text-sm font-medium"
          >
            Recargar
          </button>
        </div>
      </div>

      {/* Tabla de transacciones */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <TableComponent
          data={transactions}
          columns={columns}
          isLoading={isLoading}
          Paginator={
            <PaginatorPayments 
              count={count} 
              currentPage={currentPage}
              totalPages={totalPages}
              setPage={handlePageChange}
            />
          }
        />
      </div>
    </div>
  );
};

export default ListTransactionsPage;
