'use client';

import { yupResolver } from "@hookform/resolvers/yup";
import { deviceSchema } from "./deviceSchema";
import React from "react";
import { ControlledInput } from "@/components/forms/ControlledInput";
import { ControlledSwitch } from "@/components/forms/ControlledSwitch";
import { ControlledSelect } from "@/components/forms/ControlledSelect";
import { useModelStore } from "@/app/store/devices/modelStore";
import { SelectItem } from "@/components/ui/select";
import { useCompaniesStore } from "@/app/store/companies/companiesStore";
import { useBankStore } from "@/app/store/settings/banks/bankStore";
import {useDevicesStore} from "@/app/store/devices/devicesStore";
import { useForm } from "react-hook-form";
import type { Branch } from "@/app/store/companies/companiesStore";

type FormDeviceData = {
  device_id: string;
  model_id: string;
  mac_address: string;
  serial_number: string;
  price: number;
  company_id: string;
  branch_id: string;
  bank_id: string;
  enabled: boolean;
};
type FormDeviceHandle = {
  submit: () => void;
}; 
type Props = {
  data?: Partial<FormDeviceData>;
  onSubmit: (data: FormDeviceData | object) => void;
};
const FormDevices = React.forwardRef<FormDeviceHandle, Props>(
  ({ data, onSubmit }, ref) => {
    const { models, fetchModelList } = useModelStore();
    const { companies, fetchCompanies } = useCompaniesStore();
    const { banks, fetchBanksList } = useBankStore();
    const { devices, fetchDevicesList } = useDevicesStore();
    const [branches, setBranches] = React.useState<Branch[]>([]);

    const {
      control,
      handleSubmit,
      formState: { errors },
      setValue,
      watch,
    } = useForm<FormDeviceData>({
      resolver: yupResolver(deviceSchema),
      defaultValues: {
        device_id: "",
        model_id: "",
        mac_address: "",
        serial_number: "",
        price: 0,
        company_id: "",
        branch_id: "",
        bank_id: "",
        enabled: false,
      },
    });

    const selectedCompanyId = watch("company_id");

    React.useImperativeHandle(ref, () => ({
      submit: () => handleSubmit(onSubmit)(),
    }));

    React.useEffect(() => {
      fetchModelList();
      fetchCompanies();
      fetchBanksList();
     fetchDevicesList();
    }, [fetchModelList, fetchCompanies, fetchBanksList, fetchDevicesList]);

    React.useEffect(() => {
      if (selectedCompanyId) {
        const selectedCompany = companies.find(
          (company) => company.id === selectedCompanyId
        );
        setBranches(selectedCompany?.branches || []);
        setValue("branch_id", "");
      } else {
        setBranches([]);
      }
    }, [selectedCompanyId, companies, setValue]);

    React.useEffect(() => {
      if (data && models.length > 0) {
        setValue("device_id", String(data?.device_id) || "");
        setValue("model_id", String(data?.model_id) || "");
        setValue("mac_address", data?.mac_address || "");
        setValue("serial_number", data?.serial_number || "");
        setValue("price", data?.price || 0);
        setValue("company_id", String(data?.company_id) || "");
        setValue("branch_id", String(data?.branch_id) || "");
        setValue("bank_id", String(data?.bank_id) || "");
        setValue("enabled", data?.enabled || false);
      }
    }, [data, models, setValue]);

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ControlledSelect
          errors={errors.device_id}
          name="device_id"
          control={control}
          label="Dispositivo"
          placeholder="Introduce el dispositivo"
        >
          {devices.map((device) => (
            <SelectItem key={device.id} value={String(device.id)}>
              {device.serial_number}
            </SelectItem>
          ))}
        </ControlledSelect>
        <ControlledSelect
          name="model_id"
          control={control}
          label="Modelo"
          placeholder="Modelo"
          errors={errors.model_id}
        >
          {models.map((model) => (
            <SelectItem key={model.id} value={String(model.id)}>
              {model.name}
            </SelectItem>
          ))}
        </ControlledSelect>
        <ControlledInput
          errors={errors.mac_address}
          name="mac_address"
          control={control}
          label="Dirección MAC"
          placeholder="Introduce la dirección MAC"
        />
        <ControlledInput
          errors={errors.serial_number}
          name="serial_number"
          control={control}
          label="Número de serie"
          placeholder="Introduce el número de serie"
        />
        <ControlledInput
          errors={errors.price}
          name="price"
          control={control}
          label="Precio"
          placeholder="Introduce el precio"
        />
        <ControlledSelect
          errors={errors.company_id}
          name="company_id"
          control={control}
          label="Compañía"
          placeholder="Introduce la compañía"
        >
          {companies.map((company) => (
            <SelectItem key={company.id} value={String(company.id)}>
              {company.name}
            </SelectItem>
          ))}
        </ControlledSelect>
        <ControlledSelect
          errors={errors.branch_id}
          name="branch_id"
          control={control}
          label="Sucursal"
          placeholder="Selecciona una sucursal"
          disabled={!selectedCompanyId || branches.length === 0}
        >
          {branches.map((branch) => (
            <SelectItem key={branch.id} value={String(branch.id)}>
              {branch.name}
            </SelectItem>
          ))}
        </ControlledSelect>
        <ControlledSelect
          errors={errors.bank_id}
          name="bank_id"
          control={control}
          label="Banco"
          placeholder="Introduce el banco"
        >
          {banks.map((bank) => (
            <SelectItem key={bank.id} value={String(bank.id)}>
              {bank.name}
            </SelectItem>
          ))}
        </ControlledSelect>
        <ControlledSwitch
          control={control}
          name="enabled"
          label="Habilitado"
          aria-placeholder="Habilitado"
        />
      </form>
    );
  }
);

FormDevices.displayName = "FormDevices";
export default FormDevices;
