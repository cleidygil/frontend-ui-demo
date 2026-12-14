import * as React from "react";
import { useDisclosure, Button } from "@nextui-org/react";
import { FormMovilPay } from "./FomsAccountAffiliate/FormMovilPay";
import { FormZelle } from "./FomsAccountAffiliate/FormZelle";
import { FormTransference } from "./FomsAccountAffiliate/FormTransference";
import { useApiClient } from "@/app/service/api";
import { useMutation } from "@tanstack/react-query";
import { LuPencil } from "react-icons/lu";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoWarningOutline } from 'react-icons/io5';
import { ModalComponent } from "@/components/Modal";
import { toast } from 'sonner';

interface PaymentMethodItem {
  id: string;
  mobile?: string;
  account_number?: string;
  email?: string;
  is_active: boolean;
  is_main: boolean;
  payment_method: {
    id: string;
    name: string;
  };
  bank?: {
    id: string;
    name?: string;
  };
}

type Props = {
  item: PaymentMethodItem;
  onUpdate: () => void;
};

interface FormData {
  [key: string]: string | number | boolean;
}

interface ApiError {
  response: {
    data: Record<string, unknown> & { message?: string };
    status: number;
  };
}

const paymentMethodForms: { [key: string]: React.ElementType } = {
  '0197562d-61cf-72c2-914f-4ba953da00e7': FormMovilPay,
  '0197562d-fed7-723e-81e1-b124966e750f': FormTransference,
  '160bdbcd-a056-4e40-874d-7462359d6922': FormZelle,
};

export const EditPaymentsMethods = ({ item, onUpdate }: Props) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isDeleteModalOpen, onOpen: onDeleteModalOpen, onClose: onDeleteModalClose } = useDisclosure();
  const formRef = React.useRef<{ submit: () => void } | null>(null);
  const apiClient = useApiClient();

  const FormComponent = paymentMethodForms[item.payment_method.id];

  const editMutation = useMutation({
    mutationFn: (updatedAccount: FormData) =>
      apiClient(`/api/companies/company-payment-methods/${item.id}`, {
        method: "PUT",
        body: JSON.stringify(updatedAccount),
      }),
    onSuccess: () => {
      toast.success("Cuenta editada exitosamente");
      onUpdate();
      onClose();
    },
    onError: (error: ApiError) => {
      const response = error.response;
      if (response?.status === 400) {
        const errorMessage =
          Object.entries(response.data || {})
            .map(([key, value]) => `${key}: ${String(value)}`)
            .join(", ") || "Error desconocido";
        toast.error(errorMessage);
      } else {
        toast.error("Ocurrió un error al editar la cuenta.");
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () =>
      apiClient(`/api/companies/company-payment-methods/${item.id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Cuenta eliminada exitosamente");
      onUpdate();
    },
    onError: (error: ApiError) => {
      console.error('Error detallado al eliminar:', error);
      toast.error(error.response?.data?.message || "Ocurrió un error al eliminar la cuenta.");
    },
  });

  const handleFormSubmit = (formData: FormData) => {
    const payload: FormData = {
      bank_id: formData.bank_id,
      is_main: formData.is_main ?? item.is_main,
    };

    switch (item.payment_method.id) {
      case '0197562d-61cf-72c2-914f-4ba953da00e7': // Pago Móvil
        payload.mobile = formData.mobile;
        break;
      case '0197562d-fed7-723e-81e1-b124966e750f': // Transferencia
        payload.account_number = formData.account_number;
        break;
      case '160bdbcd-a056-4e40-874d-7462359d6922': // Zelle
        payload.email = formData.email;
        break;
    }

    editMutation.mutate(payload);
  };

  const handleSubmitClick = () => {
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        isIconOnly
        aria-label="Editar"
        className="hover:bg-green-200 rounded-full"
        onPress={onOpen}
        size="sm"
      >
        <LuPencil className="h-5 w-5 text-green-600" />
      </Button>

      <Button
        isIconOnly
        aria-label="Eliminar"
        variant="light"
        onPress={onDeleteModalOpen}
        size="sm"
      >
        <FaRegTrashAlt className="h-5 w-5 text-red-500 hover:text-red-600" />
      </Button>

      {/* Modal para Editar */}
      {FormComponent && (
        <ModalComponent
          isOpen={isOpen}
          onClose={onClose}
          title={`Editar ${item.payment_method.name}`}
          // eslint-disable-next-line react/no-children-prop
          children={
            <FormComponent
              onSubmit={handleFormSubmit}
              ref={formRef}
              data={item}
            />
          }
          footer={
            <div className="flex justify-end gap-3">
              <Button variant="bordered" onPress={onClose}>
                Cancelar
              </Button>
              <Button
                className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
                onPress={handleSubmitClick}
                isLoading={editMutation.isPending}
              >
                {editMutation.isPending ? 'Guardando...' : 'Guardar Cambios'}
              </Button>
            </div>
          }
        />
      )}

      {/* Modal para Confirmar Eliminación */}
      <ModalComponent
        isOpen={isDeleteModalOpen}
        onClose={onDeleteModalClose}
        title="Confirmar de eliminación"
        titleClassName="sr-only"
        size="sm"
        // eslint-disable-next-line react/no-children-prop
        children={
          <div>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 bg-orange-100 rounded-full p-2">
                <IoWarningOutline className="h-6 w-6 text-orange-500" />
              </div>
              <h2 className="text-lg font-bold text-gray-800">Confirmar de eliminación</h2>
            </div>
            <div className="mt-2 pl-12">
              <p className="text-sm text-gray-600">¿Estás seguro que deseas ELIMINAR esta cuenta?</p>
            </div>
          </div>
        }
        footer={
          <div className="flex justify-end gap-3 w-full">
            <Button
              variant="bordered"
              className="border-red-500 border rounded-md text-red-500 bg-red-50 hover:bg-red-200"
              onPress={onDeleteModalClose}
            >
              Cancelar
            </Button>
            <Button
              className="bg-green-500 text-white hover:bg-green-600 rounded-md"
              onPress={() => {
                deleteMutation.mutate();
                onDeleteModalClose();
              }}
              isLoading={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Eliminando...' : 'Confirmar'}
            </Button>
          </div>
        }
      />
    </div>
  );
};
