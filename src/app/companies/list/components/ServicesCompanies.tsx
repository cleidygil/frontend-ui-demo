"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  Spinner,
  Chip,
  useDisclosure,
  Button as NextUIButton,
} from "@nextui-org/react";
import { SelectItem } from "@/components/ui/select";
import { FaEye, FaPencilAlt } from "react-icons/fa";
import { IoBanOutline } from "react-icons/io5";
import { ControlledSelect } from "@/components/forms/ControlledSelect";
import TableComponent from "@/components/Table";
import { Button } from "@/components/ui/button";
import { ModalComponent } from "@/components/Modal";
import {
  useServicesStore,
  CompanyService,
  Service,
} from "@/app/store/companies/services/servicesStore";
import { useCompaniesStore } from "@/app/store/companies/companiesStore";
import { useAuthStore } from "@/app/store/authStore";
import { ServiceCard } from "../../components/ServiceCard";

const columns = [
  {
    name: "Servicio",
    value: (item: CompanyService) => item.service?.name || "N/A",
  },
  {
    name: "Código",
    value: (item: CompanyService) => item.service?.code || "N/A",
  },
  {
    name: "Sucursal",
    value: (item: CompanyService & { branchName?: string }) =>
      item.branchName || "N/A",
  },
  {
    name: "Estado",
    value: (item: CompanyService) => (
      <Chip
        color={item.active ? "success" : "danger"}
        variant="flat"
        className="capitalize"
      >
        {item.active ? "Activo" : "Inactivo"}
      </Chip>
    ),
  },
  {
    name: "Configuración",
    value: (item: CompanyService) => {
      const settings = item.settings;
      if (!settings) return "Sin configuración";

      return (
        <div className="text-sm">
          <div>RIF: {settings.rif || "N/A"}</div>
          <div>Cuenta: {settings.bankAccount || "N/A"}</div>
          <div>Código Afiliado: {settings.affiliateCode || "N/A"}</div>
        </div>
      );
    },
  },
  {
    name: "Acción",
    value: () => (
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline">
          <FaEye className="text-lg text-default-500" />
        </Button>
        <Button size="sm" variant="outline">
          <FaPencilAlt className="text-lg text-default-500" />
        </Button>
      </div>
    ),
  },
];

const ServicesCompanies = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const router = useRouter();
  const params = useParams();
  const { id: companyId } = params as { id: string };
  const searchParams = useSearchParams();

  // Stores
  const {
    allServices,
    isLoading: servicesLoading,
    error,
    fetchAllServices,
    assignServicesToCompany,
  } = useServicesStore();
  const {
    companyInfo,
    isLoading: companyLoading,
    fetchCompanyInfo,
  } = useCompaniesStore();
  const { roles } = useAuthStore();

  const { control, watch } = useForm({
    defaultValues: {
      active: searchParams.get("active") || "all",
      service: searchParams.get("service") || "all",
    },
  });

  const { active, service } = watch();
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  // Verificar si es super-admin
  const isSuperAdmin = roles?.includes("super-admin");

  // Extraer servicios asignados desde companyInfo
  const companyServices = useMemo(() => {
    if (!companyInfo?.branches) {
      return [];
    }

    const services: (CompanyService & { branchName?: string })[] = [];
    companyInfo.branches.forEach((branch) => {
      if (branch.branch_services) {
        if (branch.branch_services.service) {
          const serviceToAdd = {
            ...branch.branch_services,
            branchName: branch.name,
            service: branch.branch_services.service,
          };
          services.push(serviceToAdd);
        } else {
        }
      } else {
      }
    });

    return services;
  }, [companyInfo, companyLoading, servicesLoading]);

  const assignableServices = useMemo(() => {
    const assignedServiceIds = new Set(
      companyServices.map((cs) => cs.service.id),
    );
    return allServices.filter((service) => !assignedServiceIds.has(service.id));
  }, [allServices, companyServices]);

  const handleServiceCardToggle = (serviceId: string) => {
    setSelectedServiceIds((prev) => {
      const newSelection = [...prev];
      const index = newSelection.indexOf(serviceId);
      if (index > -1) {
        newSelection.splice(index, 1);
      } else {
        newSelection.push(serviceId);
      }
      return newSelection;
    });
  };

  const handleCloseModal = () => {
    setSelectedServiceIds([]);
    onClose();
  };

  const handleAssignServices = async () => {
    if (selectedServiceIds.length === 0) return;
    try {
      await assignServicesToCompany(companyId, selectedServiceIds);
      // Recargar información de la compañía después de asignar servicios
      await fetchCompanyInfo(companyId);
      handleCloseModal();
    } catch (error) {
      console.error("Failed to assign services:", error);
    }
  };

  useEffect(() => {
    const newParams = new URLSearchParams();
    if (active && active !== "all") newParams.set("active", active);
    if (service && service !== "all") newParams.set("service", service);
    const newSearch = newParams.toString();
    if (newSearch !== searchParams.toString()) {
      router.replace(`/companies/list/${companyId}/services?${newSearch}`, {
        scroll: false,
      });
    }
  }, []);

  useEffect(() => {
    if (companyId) {
      fetchCompanyInfo(companyId);
      fetchAllServices();
    }
  }, [companyId, fetchCompanyInfo, fetchAllServices]);

  const filteredCompanyServices = useMemo(() => {
    const activeFilter = searchParams.get("active");
    const serviceFilter = searchParams.get("service");
    if (
      (!activeFilter || activeFilter === "all") &&
      (!serviceFilter || serviceFilter === "all")
    ) {
      return companyServices;
    }
    return companyServices.filter((cs) => {
      const isActiveMatch =
        !activeFilter ||
        activeFilter === "all" ||
        String(cs.active) === activeFilter;
      const isServiceMatch =
        !serviceFilter ||
        serviceFilter === "all" ||
        cs.service.id === serviceFilter;
      return isActiveMatch && isServiceMatch;
    });
  }, [companyServices, searchParams]);

  const isLoading = servicesLoading || companyLoading;

  const modalFooter = (
    <>
      <Button variant="outline" onClick={handleCloseModal}>
        Cancelar
      </Button>
      <NextUIButton
        onPress={handleAssignServices}
        disabled={isLoading || selectedServiceIds.length === 0}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
        isLoading={isLoading}
      >
        {isLoading ? "Asignando..." : "Asignar Servicios"}
      </NextUIButton>
    </>
  );

  return (
    <div>
      <div className="flex justify-between items-center space-y-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">Servicios de la Empresa</h1>
          {companyInfo && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">{companyInfo.name}</span> -{" "}
              {companyInfo.identification}
            </div>
          )}
        </div>

        {/* Action Button - Solo visible para super-admin */}
        {isSuperAdmin && (
          <div className="flex justify-end mb-4">
            <NextUIButton
              color="primary"
              className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
              onPress={onOpen}
            >
              Asignar Servicio
            </NextUIButton>
          </div>
        )}
      </div>

      <div className="flex  items-center  mb-4">
        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center gap-x-2">
          <ControlledSelect
            name="active"
            control={control}
            placeholder="Filtrar por estado"
            className="max-w-xs"
          >
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="true">Activos</SelectItem>
            <SelectItem value="false">Inactivos</SelectItem>
          </ControlledSelect>
          <ControlledSelect
            name="service"
            control={control}
            placeholder="Filtrar por servicio"
            className="max-w-xs"
          >
            <SelectItem value="all">Todos los servicios</SelectItem>
            {allServices.map((s: Service) => (
              <SelectItem key={s.id} value={s.id}>
                {s.name}
              </SelectItem>
            ))}
          </ControlledSelect>
        </div>
      </div>

      {isLoading && filteredCompanyServices.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <Spinner label="Cargando servicios..." />
        </div>
      ) : error ? (
        <div className="text-center p-4 bg-red-50 rounded-lg">
          <h2 className="text-lg font-medium text-red-800">
            Error al cargar los servicios
          </h2>
          <p className="text-red-600 mt-2">{error}</p>
        </div>
      ) : filteredCompanyServices.length > 0 ? (
        <TableComponent
          columns={columns}
          data={filteredCompanyServices}
          isLoading={isLoading}
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg">
          <IoBanOutline className="w-16 h-16 text-gray-400" />
          <p className="mt-4 text-lg text-gray-600">
            No hay servicios asignados.
          </p>
          {isSuperAdmin ? (
            <p className="text-sm text-gray-500">
              Haz clic en &quot;Asignar Servicio&quot; para agregar servicios a
              esta compañía.
            </p>
          ) : (
            <p className="text-sm text-gray-500">
              Esta compañía no tiene servicios asignados.
            </p>
          )}
        </div>
      )}
      {/* Modal - Solo para super-admin */}
      {isSuperAdmin && (
        <ModalComponent
          isOpen={isOpen}
          onClose={handleCloseModal}
          title="Asignar Nuevos Servicios"
          size="4xl"
          footer={modalFooter}
          contentClassName="max-h-[60vh] overflow-y-auto p-2"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {assignableServices.length > 0 ? (
              assignableServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  isSelected={selectedServiceIds.includes(service.id)}
                  onChange={handleServiceCardToggle}
                />
              ))
            ) : (
              <p className="text-gray-500 col-span-full text-center py-8">
                No hay más servicios disponibles para asignar.
              </p>
            )}
          </div>
        </ModalComponent>
      )}
    </div>
  );
};

export default ServicesCompanies;
