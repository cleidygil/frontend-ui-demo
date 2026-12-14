'use client';

import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Button, Spinner } from '@nextui-org/react';
import { useRouter } from "next/navigation";
import { useServiceStore } from "@/app/store/settings/services/servicesStore";
import { useApiClient } from '@/app/service/api';
import { ServiceCard } from './ServiceCard';

// Props que recibe el componente
interface ServicesSelectionFormProps {
  branchId?: string | null;
  bankId?: string | null;
  onSelectionChange?: (serviceIds: string[]) => void;
}

const ServicesSelectionForm: React.FC<ServicesSelectionFormProps> = ({ branchId, bankId, onSelectionChange }) => {
  const router = useRouter();
  const apiClient = useApiClient();
  const { services, fetchServicesList, loading: isLoading } = useServiceStore();
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchServicesList();
  }, [fetchServicesList]);

  useEffect(() => {
    if (!onSelectionChange && (!branchId || !bankId)) {
      toast.error("Error: No se ha proporcionado un ID de sucursal o de banco.");
    }
  }, [branchId, bankId, onSelectionChange]);

  useEffect(() => {
    onSelectionChange?.(Array.from(selectedServices));
  }, [onSelectionChange, selectedServices]);

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(serviceId)) {
        newSet.delete(serviceId);
      } else {
        newSet.add(serviceId);
      }
      return newSet;
    });
  };

  const handleSubmit = async () => {
    if (selectedServices.size === 0) {
      toast.warning("Debes seleccionar al menos un servicio.");
      return;
    }

    if (!branchId || !bankId) {
      toast.error("Falta el ID de la sucursal o del banco. No se puede continuar.");
      return;
    }

    setIsSubmitting(true);
    toast.loading("Asignando servicios...");

    const servicePromises = Array.from(selectedServices).map((serviceId) => {
      const payload = {
        branch_id: branchId,
        company_bank_account_id: bankId,
        service_id: serviceId,
        active: true,
      };
      return apiClient('/api/services/service-configurations', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    });

    try {
      await Promise.all(servicePromises);
      toast.dismiss();
      toast.success("¡Servicios asignados correctamente!");
      setTimeout(() => router.push('/companies/list'), 2000);
    } catch (error) {
      toast.dismiss();
      toast.error("Error al asignar uno o más servicios.");
      console.error("Error en la asignación de servicios:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 bg-white rounded-2xl mt-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Asignar Servicios</h2>

      {isLoading ? (
        <div className="flex justify-center items-center p-8">
          <Spinner label="Cargando servicios..." />
        </div>
      ) : services.length === 0 ? (
        <div className='text-center p-8'>
            <p className="text-gray-500">No hay servicios disponibles para asignar.</p>
            <Button 
              variant="bordered" 
              className="rounded-full mt-4"
              onPress={() => router.push('/companies/list')}
            >
              Omitir por ahora
            </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                isSelected={selectedServices.has(service.id)}
                onChange={handleServiceToggle}
              />
            ))}
          </div>
  
          {!onSelectionChange && <div className="flex justify-end gap-4 pt-6 border-t">
            <Button 
              variant="bordered" 
              className="rounded-full"
              onPress={() => router.push('/companies/list')}
            >
              Omitir por ahora
            </Button>
            <Button
              onPress={handleSubmit}
              className="bg-green-500 hover:bg-green-600 text-white rounded-full"
              isDisabled={isSubmitting || selectedServices.size === 0}
              isLoading={isSubmitting}
            >
              {isSubmitting ? "Asignando..." : "Asignar Servicios"}
            </Button>
          </div>}
        </>
      )}
    </div>
  );
};

export default ServicesSelectionForm;