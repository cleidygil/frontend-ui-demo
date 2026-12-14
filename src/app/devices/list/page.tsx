"use client";
import { useDevicesStore } from "@/app/store/devices/devicesStore";
import React, { useEffect, useState } from "react";
import { DeviceParams, Devices } from "../interfaces/devices";
import TableComponent, { valueType } from "@/components/Table";
import Paper from "@mui/material/Paper";
import PaginationComponent from "@/components/Pagination";
import Chip from "@mui/material/Chip";
import EditDevice from "./components/edit";
import CreateDevice from "./components/create";

const ListDevicesPage = () => {
  const { fetchDevices, devices, count, loading } = useDevicesStore();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");

  const fetching = async () => {
    const params = new DeviceParams();
    params.page = page;
    fetchDevices({ page: params.page });
  };
  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  useEffect(() => {
    fetching();
  }, [page, fetchDevices, search]);

  const columns: valueType[] = [
    { name: "ID", value: "id" },
    { name: "Modelo", value: "model_id" },
    { name: "MAC Address", value: "mac_address" },
    { name: "Serial Number", value: "serial_number" },
    {
      name: "Estado",
      value: (item: Devices) => {
        return (
          <Chip
            color={item.enabled ? "success" : "error"}
            variant="outlined"
            size="small"
            key={item.id}
            label={item.enabled ? "Activo" : "Inactivo"}
            onClick={() => {}}
          />
        );
      },
    },
    // {
    //   name: "Creado",
    //   value: (item: Devices) => {
    //     return <span>{formatISODate(item.created_at)}</span>;
    //   },
    // },
    // {
    //   name: "Actualizado",
    //   value: (item: Devices) => {
    //     return <span>{formatISODate(item.updated_at)}</span>;
    //   },
    // },
    {
      name: "Acciones",
      value: (item: Devices) => {
        return (
          <div className="flex items-center space-x-2">
            <EditDevice data={item} />
            {/* <DeleteDevice data={item} reload={fetching} /> */}
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6 bg-white p-8 rounded-lg shadow-sm">
      <div className="flex justify-end mx-2 ">
        <CreateDevice reload={fetching} />
      </div>
      <div className="flex items-center gap-2 mb-6">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Introduce para buscar"
          className="w-full max-w-md px-2 py-2 bg-gray-4 bg-white border rounded-full text-sm"
        />
        <button className="bg-green-600 text-white px-2 py-2 rounded-full hover:bg-green-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4-4m0 0A7 7 0 104 4a7 7 0 0013 13z"
            />
          </svg>
        </button>
      </div>

      <Paper sx={{ width: "100%" }}>
        <TableComponent data={devices} columns={columns} isLoading={loading} 
        Paginator={
           <PaginationComponent
          count={count}
          page={page}
          handleNextPage={handleChangePage}
        />
        } />       
      </Paper>
    </div>
  );
};

export default ListDevicesPage;
