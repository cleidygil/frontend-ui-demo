"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCompaniesStore, Branch } from "@/app/store/companies/companiesStore";
import TableComponent, { valueType } from "@/components/Table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CreateBranch from "./components/CreateBranch";
import DeleteBranch from "./components/DeleteBranch";
import { Pagination } from "@nextui-org/react";
import React from "react";

const CompanyBranchesPage = () => {
  const params = useParams();
  const companyId = params.id as string;
  
  const [currentPage, setCurrentPage] = useState(1);
  const [paginatedBranches, setPaginatedBranches] = useState<Branch[]>([]);
  const itemsPerPage = 10;

  const {
    branches,
    isLoading,
    selectedCompany,
    fetchCompanyById,
  } = useCompaniesStore();

  useEffect(() => {
    if (companyId) {
      fetchCompanyById(companyId);
    }
  }, [companyId, fetchCompanyById]);

  // Efecto para actualizar la paginación cuando cambian las branches
  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPaginatedBranches(branches.slice(startIndex, endIndex));
  }, [branches, currentPage, itemsPerPage]);

  const handleReload = async () => {
    if (companyId) {
      await fetchCompanyById(companyId);
      // No resetear la página automáticamente, mejor mantener la posición actual
    }
  };

  const totalPages = Math.ceil(branches.length / itemsPerPage);

  const columns: valueType[] = [
    {
      name: "Código",
      value: (item: Branch) => <Badge variant="secondary">{item.code}</Badge>,  
    },
    {
      name: "Nombre",
      value: "name",
    },
    {
      name: "Email",
      value: "email",
    },
    {
      name: "Descripción",
      value: "description",
    },
    {
      name: "Acciones",
      value: (item: Branch) => (
        <div className="flex space-x-1 items-center">
          <DeleteBranch reload={handleReload} branch={item} />
        </div>
      ),
    },
  ];

  // Componente de paginación mejorado
  const PaginatorComponent = totalPages > 0 ? (
    <div className="flex flex-col items-center mt-4">
      <Pagination
        total={totalPages}
        page={currentPage}
        onChange={setCurrentPage}
        showControls
        showShadow
        color="primary"
        variant="bordered"
      />
      <div className="mt-2 text-sm text-gray-500">
        Página {currentPage} de {totalPages} • 
        Mostrando {paginatedBranches.length} de {branches.length} sucursales
      </div>
    </div>
  ) : null;

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Sucursales de {selectedCompany?.name || "Compañía"}</CardTitle>
            <CardDescription>
              Lista de todas las sucursales asignadas a la compañía. 
              {branches.length > 0 && ` (${branches.length} total${branches.length !== 1 ? 'es' : ''})`}
            </CardDescription>
          </div>
          <CreateBranch 
            reload={handleReload}
            companyId={companyId}
            onSuccess={() => {
              // Si estamos en la última página y se añade un nuevo item,
              // mover a la nueva última página
              if (currentPage === totalPages && branches.length % itemsPerPage === 0) {
                setCurrentPage(totalPages + 1);
              }
            }}
          />
        </div>
      </CardHeader>
      <CardContent>
        <TableComponent 
          columns={columns} 
          data={paginatedBranches} 
          isLoading={isLoading}
          Paginator={PaginatorComponent}
        />
      </CardContent>
    </Card>
  );
};

export default CompanyBranchesPage;