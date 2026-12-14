"use client";

import { useBankStore } from "@/app/store/settings/banks/bankStore";
import { Banks, BanksParams } from "../interface/Banks";
import Paper from "@mui/material/Paper";
import PaginationComponent from "@/components/Pagination";
import React, { useEffect, useState } from "react";
import { Spinner } from "@/components/Spinner";
import { CreateBanks } from "./components/create";
import TableComponent, { valueType } from "@/components/Table";
import { Badge } from "@/components/ui/badge";
import { CheckIcon, ShieldCheck, ShieldOff } from "lucide-react";
import { formatISODate } from "@/app/helpers/dateHelpers";
import { EditBank } from "./components/edit";

const BanksPage = () => {
  const [page, setPage] = useState(0);
  const { count, banks, fetchBanks, loading } = useBankStore();
  const fetching = async () => {
    const params = new BanksParams();
    params.page = page;
    await fetchBanks({ page: params.page });
  };

  useEffect(() => {
    fetching();
  }, [page, fetchBanks]);

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };
  const columns: valueType[] = [
    { value: "name", name: "Nombre" },
    { value: "acronym", name: "Acrónimo" },
    { value: "code", name: "Código" },
    {
      value: (item: Banks) => {
        return (
          <>
            {item.associated ? (
              <Badge
                variant="secondary"
                className="bg-neutral-500 text-white dark:bg-neutral-600"
              >
                <CheckIcon />
                Asociado
              </Badge>
            ) : (
              <Badge
                variant="secondary"
                className="bg-green-500 text-white dark:bg-green-600"
              >
                <ShieldOff />
                No Asociado
              </Badge>
            )}
          </>
        );
      },
      name: "Asociado",
    },
    {
      value: (item: Banks) => {
        return (
          <>
            {item.available ? (
              <Badge
                variant="outline"
                className="border-green-500 text-green-600 dark:bg-green-600"
              >
                <ShieldCheck />
                Disponible
              </Badge>
            ) : (
              <Badge
                variant="destructive"
                color="bg-red-500 text-white dark:bg-red-600"
                className=""
              >
                <ShieldOff width={100} />
                No disponible
              </Badge>
            )}
          </>
        );
      },
      name: "Disponible",
    },
    {
      value: (item: Banks) => {
        return <span>{formatISODate(item.created_at)}</span>;
      },
      name: "Creado",
    },
    {
      value: (item: Banks) => {
        return <span>{formatISODate(item.updated_at)}</span>;
      },
      name: "Actualizado",
    },
    {
      value: (item: Banks) => {
        return (
          <div className="flex items-center space-x-2">
            <EditBank data={item} />
          </div>
        );
      },
      name: "Acciones",
    },
  ];
  return (
    <div className="space-y-4">
      <div className="flex justify-end mx-2">
        <CreateBanks reload={fetching} />
      </div>
      {loading ? (
        <Spinner />
      ) : (
        <Paper sx={{ width: "100%" }}>
          <TableComponent columns={columns} data={banks} isLoading={loading} />
          <PaginationComponent
            count={count}
            page={page}
            handleNextPage={handleChangePage}
          />
        </Paper>
      )}
    </div>
  );
};

export default BanksPage;
