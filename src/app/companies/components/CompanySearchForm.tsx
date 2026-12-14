"use client";
import React, { useEffect, useState } from "react";
import { useApiClient } from "@/app/service/api";
import { toast } from "sonner";
import Link from "next/link";

interface Props {
  onNext: (rifType: string, rifValue: string) => void;
  onClear?: () => void;
}

interface Company {
  identification: string;
  name: string;
  email: string;
  status: string;
  trade_name: string;
  fiscal_address: string;
  id: string;
}

const normalizeIdentification = (value: string) =>
  value.replace(/[^a-z0-9]/gi, "").toUpperCase();

const CompanySearchForm = ({ onNext, onClear }: Props) => {
  const [rifType, setRifType] = useState("V");
  const [rifValue, setRifValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [, setError] = useState<string | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const apiClient = useApiClient();

  // Validación de longitud según tipo
  const validateRifLength = (type: string, value: string): boolean => {
    const maxLength = type === 'V' ? 8 : 9;
    return value.length === maxLength;
  };

  // Validación de solo números
  const validateNumeric = (value: string): boolean => {
    return /^\d+$/.test(value);
  };

  // Handler para cambio de input
  const handleRifValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Solo permite números y limita la longitud según el tipo
    const numericValue = value.replace(/\D/g, '');
    const maxLength = rifType === 'V' ? 8 : 9;
    setRifValue(numericValue.slice(0, maxLength));
  };

  // Validación en tiempo real
  useEffect(() => {
    if (!rifValue) {
      setError(null);
      return;
    }

    if (!validateNumeric(rifValue)) {
      setError("Solo se permiten números");
      return;
    }

    if (!validateRifLength(rifType, rifValue)) {
      const maxLength = rifType === 'V' ? 8 : 9;
      setError(`Debe tener exactamente ${maxLength} dígitos`);
      return;
    }

    setError(null);
  }, [rifValue, rifType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validaciones
    if (!rifValue.trim()) {
      toast.error("Por favor, ingresa un RIF o Cédula para buscar.");
      return;
    }

    if (!validateNumeric(rifValue)) {
      toast.error("El RIF/Cédula solo debe contener números");
      return;
    }

    if (!validateRifLength(rifType, rifValue)) {
      const maxLength = rifType === 'V' ? 8 : 9;
      toast.error(`El tipo ${rifType} requiere ${maxLength} dígitos`);
      return;
    }

    setLoading(true);
    try {
      const id = `${rifType}${rifValue}`;
      const res = await apiClient(`/api/orchestrator/companies/list?identification=${id}`);
      
      // Lógica de Parseo Universal
      const resData = res.data || res;
      let companyList: Company[] = [];

      if (Array.isArray(resData)) {
        companyList = resData;
      } else if (resData && typeof resData === 'object') {
        const potentialData = resData.data || resData;
        if (Array.isArray(potentialData)) {
          companyList = potentialData;
        } else if (potentialData && typeof potentialData === 'object') {
          companyList = [potentialData as unknown as Company];
        }
      }
      
      const companyFound = companyList.find(
        (c) =>
          c &&
          normalizeIdentification(c.identification) === normalizeIdentification(id),
      );

      if (companyFound) {
        setCompany(companyFound);
        toast.success("Compañía encontrada, puede proceder a ver su perfil.");
      } else {
        toast.info("No se encontró una compañía con este documento de identidad en nuestros registros. Puede proceder a registrarla.");
        onNext(rifType, rifValue);
      }
    } catch (error: unknown) {
      if (error instanceof Error && error.message.includes('404')) {
        toast.info("No se encontró una compañía con este documento de identidad en nuestros registros. Puede proceder a registrarla.");
        onNext(rifType, rifValue);
      } else {
        toast.error("Ocurrió un error al buscar la compañía.");
        console.error("Error al buscar la compañía:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setRifType("V");
    setRifValue("");
    setCompany(null);
    setError(null);
    onClear?.();
  };


  return (
    <div className="max-w-xl mx-auto mt-20 p-6">
      <form onSubmit={handleSubmit} className="space-y-6 text-center">
        <label className="block text-gray-700 text-lg font-medium mb-4">
          Ingresa la cédula o rif del comercio
        </label>
        <div className="flex justify-center gap-2 ">
          <select
            value={rifType || 'V'}
            onChange={(e) => setRifType(e.target.value)}
            className="border border-gray-500 rounded-full w-18 px-3 py-2 text-gray-700"
            
          >
            <option value="V" className="rounded-lg bg-white hover:bg-lime-100 m-1">V</option>
            <option value="J" className="rounded-lg bg-white hover:bg-lime-100 m-1">J</option>
            <option value="E" className="rounded-lg bg-white hover:bg-lime-100 m-1">E</option>
            <option value="G" className="rounded-lg bg-white hover:bg-lime-100 m-1">G</option>
          </select>
          <input
            type="text"
            value={rifValue || ''}
            onChange={handleRifValueChange}
            placeholder="Cédula o RIF"
            className="w-72 border border-gray-500 rounded-full px-4 py-2"
            maxLength={rifType === 'V' ? 8 : 9}
            inputMode="numeric"

          />
        </div>
        {!company && (
          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-500 text-white py-2 rounded-full text-base font-semibold transition"
            >
              {loading ? "Buscando..." : "Siguiente"}
            </button>
          </div>
        )}
      </form>

      {company && (
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="w-full bg-white rounded-lg shadow p-6 text-center">
            <div className="flex items-start gap-3">
              <div className="shrink-0 bg-gray-200 rounded-full p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4a2 2 0 012-2h2a2 2 0 012 2v4m0 0h4m-4 0V5a2 2 0 012-2h4a2 2 0 012 2v16m-6 0h6" /></svg>
              </div>
              <div className="flex-1 text-left min-w-0">
                <h3 className="font-bold uppercase text-gray-700 break-words">{company.name}</h3>
                <p className="text-sm text-gray-500 font-mono">{company.identification}</p>
                <p className="text-sm text-gray-500">{company.email}</p>
              </div>
              <span className="px-3 py-1 bg-lime-600 text-white text-xs rounded-full">{company.status || 'ACTIVO'}</span>
            </div>
            {company.trade_name && company.trade_name.toLowerCase() !== 'null' && (
              <p className="mt-4 text-gray-500 text-sm uppercase">{company.trade_name}</p>
            )}
            {company.fiscal_address && company.fiscal_address.toLowerCase() !== 'null' && (
              <p className="mt-4 text-gray-500 text-sm text-left">{company.fiscal_address}</p>
            )}
            <Link href={`/companies/list/${company.id}/info_company/`} className="mt-4 inline-flex items-center text-lime-600 font-semibold hover:underline">
              Ir al perfil <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="w-full mt-4 py-3 px-6 bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-75"
          >
            Limpiar
          </button>
        </div>
      )}
    </div>
  );
};

export default CompanySearchForm;
