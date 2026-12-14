import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Spinner } from '@nextui-org/react';
import ServicesSelectionForm from '@/app/companies/components/ServicesSelectionForm'; 
import { IoIosAdd } from 'react-icons/io';
import { toast } from 'sonner';
import { useApiClient } from '@/app/service/api';

// Interfaces


interface Branch {
  id: string;
  is_primary: boolean;
}

interface BankAccount {
  id: string;
  bank_id: string;
}

interface Props {
  companyId: string;
  onServiceAdded: () => void;
}

export const AddServices: React.FC<Props> = ({ companyId, onServiceAdded }) => {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const apiClient = useApiClient();
  const queryClient = useQueryClient();

  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // 2. Fetch company's primary branch and bank account
  const { data: primaryData, isLoading: isLoadingPrimaryData, error: primaryDataError } = useQuery({
    queryKey: ['primaryCompanyData', companyId],
    queryFn: async () => {
      // Fetch branches
      const branchesRes = await apiClient(`/api/branches?company_id=${companyId}`  , {
        method: 'GET',
      });
      const branches: Branch[] = branchesRes.data.data || branchesRes.data;
      const primaryBranch = branches.find(b => b.is_primary);
      if (!primaryBranch) throw new Error('No se encontró la sucursal principal.');

      // Fetch bank accounts and use the first one as the primary
      const bankAccountsRes = await apiClient(`/api/bank-accounts?company_id=${companyId}` , {
        method: 'GET',
      });
      const bankAccounts: BankAccount[] = bankAccountsRes.data.data || bankAccountsRes.data;
      const primaryBankAccount = bankAccounts[0];
      if (!primaryBankAccount) throw new Error('No se encontró una cuenta bancaria.');

      return {
        branchId: primaryBranch.id,
        bankId: primaryBankAccount.bank_id,
      };
    },
    enabled: isOpen,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  // 3. Mutation to add the services
  const addServicesMutation = useMutation({
    mutationFn: async (servicesToAdd: string[]) => {
      if (!primaryData) {
        throw new Error("Faltan datos de la sucursal o banco.");
      }
      const { branchId, bankId } = primaryData;

      const promises = servicesToAdd.map(serviceId => {
        return apiClient('/api/services/service-configurations', {
          method: 'POST',
          body: JSON.stringify({
            branch_id: branchId,
            bank_id: bankId,
            service_id: serviceId,
            active: true,
          }),
        });
      });

      return Promise.all(promises);
    },
    onSuccess: () => {
      toast.success('Servicios añadidos correctamente.');
      queryClient.invalidateQueries({ queryKey: ['companyServices', companyId] });
      onServiceAdded();
      onClose();
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      console.error(error);
      const errorMessage = error.response?.data?.message || 'Ocurrió un error al añadir los servicios.';
      toast.error(errorMessage);
    },
  });

  const handleSubmit = () => {
    if (selectedServices.length === 0) {
      toast.warning('Debes seleccionar al menos un servicio.');
      return;
    }
    addServicesMutation.mutate(selectedServices);
  };

  return (
    <>
      <Button color="primary" startContent={<IoIosAdd />} onPress={onOpen}>
        Añadir Servicio
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} onClose={() => setSelectedServices([])}>
        <ModalContent>
          {(onCloseModal) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Añadir Nuevos Servicios</ModalHeader>
              <ModalBody>
                {isLoadingPrimaryData ? (
                  <div className="flex justify-center items-center h-40">
                    <Spinner label="Cargando datos..." />
                  </div>
                ) : primaryDataError ? (
                  <div className="text-danger text-center p-4">
                    <p>Error al cargar datos necesarios:</p>
                    <p className="text-sm">{(primaryDataError as Error).message}</p>
                  </div>
                ) : (
                  <ServicesSelectionForm onSelectionChange={setSelectedServices} />
                )}
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onCloseModal}>
                  Cancelar
                </Button>
                <Button
                  color="primary"
                  onPress={handleSubmit}
                  isLoading={addServicesMutation.isPending}
                  isDisabled={!!primaryDataError || isLoadingPrimaryData}
                >
                  Añadir Servicios
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};
