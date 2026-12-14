import React, { useState } from 'react';
import { Button } from '@nextui-org/react';
import { LuPencil } from 'react-icons/lu';
import { useParams } from 'next/navigation';
import { useCompaniesStore, type Company } from '@/app/store/companies/companiesStore';
import CompanyRegisterForm from '../../components/CompanyRegisterForm';

interface InfoCompanyProps {
  company: Company | null;
}

const DetailRow = ({ label, value }: { label: string; value: string | number | null | undefined }) => (
  <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
    <dt className="text-sm font-medium text-gray-500">{label}</dt>
    <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">{value || 'No disponible'}</dd>
  </div>
);

export const InfoCompany = ({ company }: InfoCompanyProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const params = useParams();
  const { fetchCompanyById } = useCompaniesStore();

  const handleFinishEditing = () => {
    setIsEditing(false);
    if (params.id) {
      fetchCompanyById(params.id as string);
    }
  };
  const statusClass = company?.active === true 
    ? 'bg-green-100 text-green-800 font-bold' 
    : 'bg-green-100 text-green-800 font-bold';
  if (!company) {
    return null;
  }

  if (isEditing) {
    return (
      <CompanyRegisterForm
        isEditMode
        company={company}
        onFinish={handleFinishEditing}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden my-6">
      <div className="px-4 my-5 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">
              Información de la Compañía
            </h1>
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${statusClass}`}>
              {/* {company.active ? 'ACTIVO' : 'INACTIVO'} */}
              { 'ACTIVO' }
            </span>
          </div>
          <Button
            isIconOnly
            aria-label="Editar"
            className="rounded-full hover:bg-green-500"
            onPress={() => setIsEditing(true)}
            size="sm"
          >
            <LuPencil className="h-5 w-5 text-green-600 hover:text-green-800" />
          </Button>
        </div>
      </div>
      <div className="shadow overflow-hidden sm:rounded-lg">
        <dl className="p-4 divide-y divide-gray-200">
          <DetailRow label="RIF" value={company.identification} />
          <DetailRow label="Nombre" value={company.name} />
          <DetailRow label="Correo" value={company.email} />
          <DetailRow label="Dirección Fiscal" value={company.fiscal_address} />
          <DetailRow label="Teléfono fijo" value={company.phone} />
          <DetailRow label="Celular" value={company.mobile} />
        </dl>
      </div>
    </div>
  );
};
