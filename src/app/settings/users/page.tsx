"use client";
import TableComponent, { valueType } from "@/components/Table";
import React, { useEffect, useState } from "react";
import { UserParams, UsersAll } from "../interface/Users";
import Chip from "@mui/material/Chip";
import PaginationComponent from "@/components/Pagination";
import Paper from "@mui/material/Paper";
import CreateUsers from "./components/create";
import EditUser from "./components/edit";
import ChangeStatus from "./components/changeStatus";
import { useUserStore } from "@/app/store/settings/users/useDataStore";

const UsersPage = () => {
  const [page, setPage] = useState(0); 
  const { users, count, fetchUsers } = useUserStore();
  
  const fetching = async (pageNumber?: number) => {
    const params = new UserParams();
    params.page = (pageNumber ?? page) + 1;
    fetchUsers({ page: params.page });
  };

  useEffect(() => {
    fetching();
  }, [page, fetchUsers]);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const reloadCurrentPage = () => {
    fetching(page);
  };

  const columns: valueType[] = [
    { name: "Usuario", value: "name" },
    { name: "Identificación", value: "identification" },
    { name: "Correo electrónico", value: "email" },
    {
      name: "Compañia",
      value: (item: UsersAll) => {
        return (
          <Chip
            color={item.parent_id ? "success" : "info"}
            variant="outlined"
            size="small"
            key={item.id}
            label={item.parent_id ? "Usuario" : "Compañia"}
          />
        );
      },
    },
    {
      name: "Estado",
      value: (item: UsersAll) => {
        return (
          <Chip
            color={item.active ? "success" : "error"}
            variant="outlined"
            size="small"
            key={item.id}
            label={item.active ? "Activo" : "Inactivo"}
          />
        );
      },
    },
    {
      name: "Acción",
      value: (e: UsersAll) => (
        <React.Fragment>
          <div className="flex space-x-1 items-center">
            <EditUser reload={reloadCurrentPage} data={e} />
            <ChangeStatus reload={reloadCurrentPage} data={e} />
          </div>
        </React.Fragment>
      ),
    },
  ];
  
  return (
    <div className="space-y-4">
      <div className="flex justify-end mx-2">
        <CreateUsers reload={reloadCurrentPage} />
      </div>
      <Paper sx={{ width: "100%" }}>
        <TableComponent data={users} columns={columns} isLoading={false} />
        <PaginationComponent
          count={count}
          page={page}
          handleNextPage={handleChangePage}
        />
      </Paper>
    </div>
  );
};

export default UsersPage;
