"use client";
import React, { useEffect, useState, useMemo } from "react";
import { useWarehouseStore, Warehouses } from "@/app/store/devices/warehouse/warehouseStore";
import { useModelStore } from "@/app/store/devices/modelStore";
import { useBankStore } from "@/app/store/settings/banks/bankStore";
import { useCompaniesStore } from "@/app/store/companies/companiesStore";
import Paper from "@mui/material/Paper";
import CreateProduct from "./components/create";
import PaginationComponent from "@/components/Pagination";
import TableComponent, { valueType } from "@/components/Table";
import Chip from "@mui/material/Chip";
import { Spinner } from "@nextui-org/react";
// import WarehouseFilters from "./components/filters";
import PaymentsFilters from "./components/PaymentsFilters";

const WarehousePage = () => {
  // 1. Obtener datos y funciones de todos los stores relevantes
  const { fetchWarehouses, warehouses, count, loading } = useWarehouseStore();
  const { models, fetchModelList } = useModelStore();
  const { banks, fetchBanksList } = useBankStore();
  const { companies, fetchCompanies } = useCompaniesStore();

  const [page, setPage] = useState(0);
  // 2. Cargar los catálogos (modelos, bancos, compañías) una sola vez
  useEffect(() => {
    fetchModelList();
    fetchBanksList();
    fetchCompanies();
  }, [fetchModelList, fetchBanksList, fetchCompanies]);

  // 3. Cargar los datos del inventario (paginados y filtrados)
  useEffect(() => {
    const params = {
      page: page,
    };
    fetchWarehouses(params);
  }, [page, fetchWarehouses]);

  // 4. Crear mapas de búsqueda para un rendimiento óptimo
  const modelsMap = useMemo(() => new Map(models.map(m => [m.id, m.name])), [models]);
  const banksMap = useMemo(() => new Map(banks.map(b => [b.id, b.name])), [banks]);
  const companiesMap = useMemo(() => new Map(companies.map(c => [c.id, c.name])), [companies]);
  const branchesMap = useMemo(() => {
    const map = new Map<string, string>();
    companies.forEach(c => {
      c.branches?.forEach(b => map.set(b.id, b.name));
    });
    return map;
  }, [companies]);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  // 5. Actualizar las columnas para mostrar nombres
  const columns: valueType[] = [
    { name: "Serial", value: "serial" },
    { name: "MAC Address", value: "mac_address" },
    { name: "Precio", value: "price" },
    { 
      name: "Modelo", 
      value: (item: Warehouses) => modelsMap.get(item.model_id) || item.model_id 
    },
    { 
      name: "Compañía", 
      value: (item: Warehouses) => companiesMap.get(item.company_id) || item.company_id 
    },
    { 
      name: "Sucursal", 
      value: (item: Warehouses) => branchesMap.get(item.branch_id) || item.branch_id 
    },
    { 
      name: "Banco", 
      value: (item: Warehouses) => banksMap.get(item.bank_id) || item.bank_id 
    },
    {
      name: "Estado",
      value: (item: Warehouses) => {
        const isEnabled = item.status === 'active' || item.status === 'enabled';
        return (
          <Chip
            label={item.status}
            color = {isEnabled ? "success" : "error"}
            size="small"
          />
        );
      },

    },

    
  ];

  return (
    <div className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
      <PaymentsFilters />
      <div className="flex justify-end mx-2">
        <CreateProduct />
      </div>


      {loading ? (
        <Spinner />
      ) : (
        <Paper sx={{ width: "100%"}}>
          <TableComponent columns={columns} data={warehouses} isLoading={loading} 
          Paginator={
             <PaginationComponent
            count={count}
            page={page}
            handleNextPage={handleChangePage}
          />
          }/>
         
        </Paper>
      )}
    </div>
  );
};

export default WarehousePage;
