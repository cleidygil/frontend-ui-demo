import * as React from "react";
import { Card, CardHeader, CardBody, Chip } from "@nextui-org/react";
import { HiOutlineBuildingLibrary, HiOutlineCreditCard } from "react-icons/hi2";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { useBankStore } from '@/app/store/settings/banks/bankStore';

// Interfaz para las cuentas bancarias afiliadas
interface AccountPayment {
  id: string;
  company_id: string;
  bank_id: string;
  number: string;
  mobile?: string;
  email?: string;
  is_active?: boolean;
  is_main?: boolean;
  bank?: {
    id: string;
    name?: string;
  };
  company?: {
    id: string;
    name?: string;
  };
}

interface AccountPaymentCardProps {
  accountPayment: AccountPayment;
}

export const AccountPaymentCard = ({ accountPayment }: AccountPaymentCardProps) => {
  const { banks, fetchBanksList } = useBankStore();

  React.useEffect(() => {
    if (banks.length === 0) {
      fetchBanksList();
    }
  }, [banks.length, fetchBanksList]);

  // Determinar el tipo de cuenta y el icono apropiado
  const getAccountType = () => {
    if (accountPayment.mobile) return { type: 'Pago Móvil', icon: HiOutlineDeviceMobile };
    if (accountPayment.email) return { type: 'Zelle', icon: HiOutlineCreditCard };
    return { type: 'Transferencia', icon: HiOutlineBuildingLibrary };
  };

  const { icon: Icon } = getAccountType();

  const getIdentifier = () => {
    if (accountPayment.mobile) return accountPayment.mobile;
    if (accountPayment.email) return accountPayment.email;
    return accountPayment.number;
  };

  const getBankName = () => {
    if (accountPayment.bank?.name) return accountPayment.bank.name;
    return banks.find((bank) => bank.id === accountPayment.bank_id)?.name || 'Banco no encontrado';
  };

  const statusClass = accountPayment.is_active
  ? 'bg-green-100 text-green-800 font-bold' 
  : 'bg-red-100 text-red-800 font-bold';
if (!accountPayment) {
  return null;
}

  return (
    <Card className="w-full max-w-sm p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-500 hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800">
      <CardHeader className="flex items-start justify-between gap-4 pb-2">
        <div className="flex items-center gap-4">
          <div className="bg-lime-100 dark:bg-lime-900/50 p-3 rounded-lg">
            <Icon className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div>
            {/* <h4 className="font-bold text-lg text-gray-800 dark:text-gray-100">{type}</h4> */}
            <h4 className="font-bold text-lg text-gray-800 dark:text-gray-100">Cuenta</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{getBankName()}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {accountPayment.is_main && (
            <span color="success" className="text-xs font-bold text-green-600 dark:text-green-400">
              Principal
            </span>
          )}
          {/* Aquí se puede agregar el botón de editar más adelante */}
        </div>
      </CardHeader>
      <CardBody className="py-4 space-y-3">
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">Identificador:</p>
          <p className="text-sm font-mono font-medium text-gray-700 dark:text-gray-200">
            {getIdentifier() || 'N/A'}
          </p>
        </div>
        
        {accountPayment.number && accountPayment.number !== getIdentifier() && (
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Número de cuenta:</p>
            <p className="text-sm font-mono font-medium text-gray-700 dark:text-gray-200">
              {accountPayment.number}
            </p>
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">Banco:</p>
          <p className="text-sm font-mono font-medium text-gray-700 dark:text-gray-200">
            {getBankName()}
          </p>
        </div>
        
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">Estado:</p>
          <Chip 
            color={accountPayment.is_active ? "success" : "danger"}
            variant="flat" 
            size="sm"
          >
             <span className={`px-2 py-1 rounded-full text-xs font-bold ${statusClass}`}>
              {accountPayment.is_active ? 'ACTIVO' : 'INACTIVO'}
            </span>
          </Chip>
        </div>
      </CardBody>
    </Card>
  );
};
