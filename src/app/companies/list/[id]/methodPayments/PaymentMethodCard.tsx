import * as React from "react";
import { Card, CardHeader, CardBody, Chip } from "@nextui-org/react";
import {
  HiOutlineDeviceMobile,
  HiOutlineCreditCard,
} from "react-icons/hi";
import { SiZelle } from "react-icons/si";
import { BiTransfer } from "react-icons/bi";
import { EditPaymentsMethods } from "./EditPaymentsMethods";
import {useBankStore} from '@/app/store/settings/banks/bankStore';

// Esta interfaz debe coincidir con la data que viene del API
export interface PaymentMethod {
  id: string;
  company_bank_account_id: string;
  payment_method_id: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  is_active: boolean;
  is_main: boolean;
  payment_method: {
    id: string;
    name: string;
  };
  company_bank_account: {
    id: string;
    company_id: string;
    bank_id: string;
    number?: string; // account_number
    mobile?: string;
    email?: string;
  };
}

interface PaymentMethodCardProps {
  method: PaymentMethod;
  onUpdate: () => void;
};

// Mapeo de ID de método de pago a su icono correspondiente
const paymentMethodIcons: { [key: string]: React.ElementType } = {
  '1': HiOutlineDeviceMobile, // Pago Móvil
  '2': BiTransfer, // Transferencia
  '3': SiZelle, // Zelle 
  '0197562d-61cf-72c2-914f-4ba953da00e7': HiOutlineDeviceMobile,
  '0197562d-fed7-723e-81e1-b124966e750f': BiTransfer,
  '160bdbcd-a056-4e40-874d-7462359d6922': SiZelle,
};
 
export const PaymentMethodCard = ({ method, onUpdate }: PaymentMethodCardProps) => {
  const {banks, fetchBanksList} = useBankStore();

  React.useEffect(() => {
    if (banks.length === 0) {
      fetchBanksList();
    }
  }, [banks.length, fetchBanksList]);

  // Selecciona el icono basado en el ID, o usa uno por defecto
  const Icon = paymentMethodIcons[method.payment_method.id] || HiOutlineCreditCard;

  const getIdentifier = () => {
    switch (method.payment_method.id) {
      case '1': // Pago Móvil
      case '0197562d-61cf-72c2-914f-4ba953da00e7':
        return method.company_bank_account.mobile;
      case '2': // Transferencia
      case '0197562d-fed7-723e-81e1-b124966e750f':
        return method.company_bank_account.number;
      case '3': // Zelle
      case '160bdbcd-a056-4e40-874d-7462359d6922':
        return method.company_bank_account.email;
      default:
        return 'Datos no disponibles';
    }
  };

  return (
    <Card className="w-full max-w-sm p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-lime-500 hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800">
      <CardHeader className="flex items-start justify-between gap-4 pb-2">
        <div className="flex items-center gap-4">
          <div className="bg-lime-100 dark:bg-lime-900/50 p-3 rounded-lg">
            <Icon className="w-8 h-8 text-lime-600 dark:text-lime-400" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-gray-800 dark:text-gray-100">{method.payment_method.name}</h4>
            {method.company_bank_account.bank_id && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{banks.find((bank) => bank.id === method.company_bank_account.bank_id)?.name}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {method.is_main && (
            <Chip color="success" variant="flat" size="sm">Principal</Chip>
          )}
          <EditPaymentsMethods item={method} onUpdate={onUpdate} />
        </div>
      </CardHeader>
      <CardBody className="py-4 space-y-3">
      
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">Identificador:</p>
          <p className="text-sm font-mono font-medium text-gray-700 dark:text-gray-200">{method.company_bank_account.number || getIdentifier() || 'N/A'}</p>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">Banco:</p>
          <p className="text-sm font-mono font-medium text-gray-700 dark:text-gray-200">{banks.find((bank) => bank.id === method.company_bank_account.bank_id)?.name || 'N/A'}</p>
        </div>
      </CardBody>
    </Card>
  );
};
