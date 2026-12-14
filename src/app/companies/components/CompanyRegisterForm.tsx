"use client";

import React, { useEffect, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@nextui-org/react";
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { toast } from "sonner";
import { useApiClient } from "@/app/service/api";
import { ControlledInput } from "@/components/forms/ControlledInput";
import { ControlledTextarea } from "@/components/forms/ControlledTextarea";
import { ControlledSelect } from "@/components/forms/ControlledSelect";
import { SelectItem } from "@/components/ui/select";
import { useCompaniesStore } from "@/app/store/companies/companiesStore";
import { useBankStore } from "@/app/store/settings/banks/bankStore";
import { companySchema, creationSchema } from "@/app/companies/components/CompanyShema";
import * as yup from "yup";

type CompanyFormData = yup.InferType<typeof companySchema>;
type CompanyFormInput = {
  [Field in keyof CompanyFormData]-?: CompanyFormData[Field];
};

// 3. Component Props
interface Company {
  id: string | number;
  name: string;
  identification: string;
  fiscal_address?: string;
  email?: string;
  phone?: string;
  mobile?: string;
}

interface CompanyRegisterFormProps {
  isEditMode?: boolean;
  company?: Company | null;
  initialRifType?: string;
  initialRifValue?: string;
  onSuccess?: (companyId: string, branchId: string, bankId: string | null) => void;
  onCancel: () => void;
  onFinish?: () => void;
}

// 4. Component Implementation
const CompanyRegisterForm: React.FC<CompanyRegisterFormProps> = ({
  isEditMode = false,
  company = null,
  initialRifType,
  initialRifValue,
  onSuccess,
  onCancel,
  onFinish,
}) => {
  const apiClient = useApiClient();
  const { isLoading, companies, fetchCompanies } = useCompaniesStore();
  const { banks, fetchBanksList } = useBankStore();
  const [isBranch, setIsBranch] = useState(false);

  const validationSchema = isEditMode ? companySchema : creationSchema;

  useEffect(() => {
    fetchBanksList();
    fetchCompanies(); // Cargar la lista de compañías para el selector
  }, [fetchBanksList, fetchCompanies]);

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<CompanyFormInput, unknown, CompanyFormData>({
    resolver: yupResolver(validationSchema) as Resolver<
      CompanyFormInput,
      unknown,
      CompanyFormData
    >,
    mode: "onTouched",
  });

  useEffect(() => {
    if (isEditMode && company) {
      reset({
        identification: company.identification,
        company_name: company.name,
        fiscal_address: company.fiscal_address || "",
        email: company.email || "",
        phone: company.phone || "",
        mobile: company.mobile || "",
      });
    } else if (initialRifType && initialRifValue) {
      reset({
        identification: `${initialRifType}${initialRifValue}`,
        company_name: "",
        fiscal_address: "",
        email: "",
        phone: "",
        mobile: "",
        bank_id: "",
        account_number: "",
        account_mobile: "",
        branch: {
          name: "",
          code: "",
          email: "",
          description: "",
        },
      });
    }
  }, [isEditMode, company, initialRifType, initialRifValue, reset]);

  const handleCancel = () => {
    reset();
    onCancel();
  };

  const onSubmit = async (data: CompanyFormData) => {
    if (isEditMode && company) {
      const updatePayload = {
        name: data.company_name,
        fiscal_address: data.fiscal_address,
        email: data.email,
        phone: data.phone,
        mobile: data.mobile,
      };

      toast.promise(
        apiClient(`/api/companies/${company.id}`, {
          method: "PUT",
          body: JSON.stringify(updatePayload),
        }),
        {
          loading: "Actualizando compañía...",
          success: () => {
            onFinish?.();
            return "Compañía actualizada con éxito.";
          },
          error: (err) => {
            console.error(err);
            return "Error al actualizar la compañía.";
          },
        }
      );
      return;
    }

    // --- Creation Logic ---
    if (!data.branch) return;

    try {
      const companyPayload = {
        identification: data.identification,
        name: data.company_name,
        fiscal_address: data.fiscal_address || null,
        email: data.email,
        phone: data.phone,
        mobile: data.mobile,
      };

      const newCompany = await apiClient("/api/companies", {
        method: "POST",
        body: JSON.stringify(companyPayload),
      });


      const branchPayload = {
        company_id: newCompany.data.id,
        ...data.branch,
      };

      const newBranch = await apiClient("/api/companies/branches", {
        method: "POST",
        body: JSON.stringify(branchPayload),
      });

      // Solo crear cuenta bancaria si se proporcionaron los datos requeridos
      if (data.bank_id && data.account_number) {
        const bankAccountPayload = {
          company_id: newCompany.data.id,
          bank_id: data.bank_id,
          number: data.account_number,
          mobile: data.account_mobile || null,
          is_active: true,
          is_main: true,
        };

        await apiClient("/api/companies/bank-accounts", {
          method: "POST",
          body: JSON.stringify(bankAccountPayload),
        });
      }

      toast.success("¡Compañía registrada con éxito! Ahora asigna los servicios.");
      onSuccess?.(newCompany.data.id, newBranch.data.id, data.bank_id ?? null);
      onFinish?.();
    } catch (error: unknown) {
      console.error("Error during company registration:", error);
      toast.error(error instanceof Error ? error.message : "Ocurrió un error al registrar la compañía.");
    }
  };

  // Helper para renderizar títulos de sección
  const SectionTitle = ({ title }: { title: string }) => (
    <div className="flex items-center col-span-12">
      <div className="flex-grow border-t border-gray-300"></div>
      <h2 className="px-4 text-lg font-semibold text-gray-600">{title}</h2>
      <div className="flex-grow border-t border-gray-300"></div>
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 p-8 bg-white rounded-2xl mt-6 border border-gray-200"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <SectionTitle title="Datos de la Compañía" />

        <div className="col-span-6">
          <ControlledInput
            name="company_name"
            control={control}
            label="Razón Social"
            placeholder="Introduce la razón social"
            labelPlacement="outside"
          />
        </div>

        <div className="col-span-6">
          <ControlledInput
            name="identification"
            control={control}
            isReadOnly
            label="RIF o Cédula"
            labelPlacement="outside"
          />
        </div>

        <div className="col-span-12">
          <ControlledTextarea
            name="fiscal_address"
            control={control}
            label="Dirección Fiscal"
            placeholder="Introduce la dirección fiscal"
            labelPlacement="outside"
          />
        </div>

        <div className="col-span-12 flex items-center gap-4 ">
          <div className="flex items-center space-x-2 ">
            <Label htmlFor="is-branch-switch">¿Es una sucursal?</Label>
            <Switch id="is-branch-switch" checked={isBranch} onCheckedChange={setIsBranch} />
          </div>
          {isBranch && (
            <div className="w-96">
              <ControlledSelect 
                name="parent_id"
                control={control}
                placeholder="Buscar la compañía a la que pertenece"
                labelPlacement="outside"
              >
                {companies.map((comp) => (
                  <SelectItem key={comp.id} value={comp.id}>
                    {comp.name}
                  </SelectItem>
                ))}
              </ControlledSelect>
            </div>
          )}
        </div>

        <SectionTitle title="Información de contacto" />

        <div className="col-span-6">
          <ControlledInput
            name="email"
            control={control}
            label="Correo electrónico"
            placeholder="Introduce el correo"
            labelPlacement="outside"
          />
        </div>
        <div className="col-span-6">
          <ControlledInput
            name="phone"
            control={control}
            label="Teléfono de contacto"
            placeholder="Introduce el teléfono"
            labelPlacement="outside"
          />
        </div>
        <div className="col-span-6">
          <ControlledInput
            name="mobile"
            control={control}
            label="Teléfono móvil"
            placeholder="Introduce el móvil"
            labelPlacement="outside"
          />
        </div>

        {!isEditMode && (
          <>
            <SectionTitle title="Datos Bancarios" />

            <div className="col-span-6">
              <ControlledSelect
                errors={errors.bank_id}
                name="bank_id"
                control={control}
                label="Banco"
                placeholder="Elige un banco"
                labelPlacement="outside"
              >
                {banks.map((bank) => (
                  <SelectItem key={bank.id} value={bank.id}>
                    {bank.name}
                  </SelectItem>
                ))}
              </ControlledSelect>
            </div>
            <div className="col-span-6">
              <ControlledInput
                errors={errors.account_number}
                name="account_number"
                control={control}
                label="Número de Cuenta"
                placeholder="Introduce el número de cuenta"
                maxLength={20}
                labelPlacement="outside"
              />
            </div>
            <div className="col-span-6">
              <ControlledInput
                errors={errors.account_mobile}
                name="account_mobile"
                control={control}
                label="Teléfono Móvil (Cuenta)"
                placeholder="Introduce el teléfono de la cuenta"
                labelPlacement="outside"
              />
            </div>

            <SectionTitle title="Datos de la Sucursal Principal" />
            <div className="col-span-6">
              <ControlledInput
                errors={errors.branch?.name}
                name="branch.name"
                control={control}
                label="Nombre de la Sucursal"
                placeholder="Ej: Oficina Principal"
                labelPlacement="outside"
              />
            </div>
            <div className="col-span-6">
              <ControlledInput
                errors={errors.branch?.code}
                name="branch.code"
                control={control}
                label="Código de Sucursal"
                placeholder="Ej: OP-001"
                labelPlacement="outside"
              />
            </div>
            <div className="col-span-6">
              <ControlledInput
                errors={errors.branch?.email}
                name="branch.email"
                control={control}
                label="Email de la Sucursal"
                placeholder="sucursal@ejemplo.com"
                labelPlacement="outside"
              />
            </div>
            <div className="col-span-6">
              <ControlledTextarea
                errors={errors.branch?.description}
                name="branch.description"
                control={control}
                label="Descripción de la Sucursal"
                placeholder="Introduce la descripción"
                labelPlacement="outside"
              />
            </div>
          </>
        )}
      </div>

      {/* --- Buttons --- */}
      <div className="flex justify-end gap-4 pt-4">
        <Button variant="bordered" className="rounded-full" onPress={handleCancel}>
          Cancelar
        </Button>
        <Button
          className="bg-green-500 hover:bg-green-600 text-white rounded-full"
          type="submit"
          isDisabled={!isValid || isLoading}
          isLoading={isLoading}
        >
          {isLoading ? "Guardando..." : (isEditMode ? "Guardar Cambios" : "Guardar y Continuar")}
        </Button>
      </div>
    </form>
  );
};

export default CompanyRegisterForm;
