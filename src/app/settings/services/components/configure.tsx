"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@/components/ui/button";
import { ControlledSelect } from "@/app/components/forms/ControlledSelect";
import { ControlledTextarea } from "@/app/components/forms/ControlledTextarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SettingsIcon } from "lucide-react";
import { Services } from "@/app/settings/interface/Service";
import { toast } from "sonner";
import {
  type Branch,
  type CompanyBankAccount,
  useCompaniesStore,
} from "@/app/store/companies/companiesStore";
import { SelectItem } from "@/components/ui/select";

// --- Validation Schema ---
const configurationSchema = yup.object().shape({
  bank_account_id: yup.string().required("La cuenta bancaria es requerida"),
  branch_id: yup.string().required("La sucursal es requerida"),
  settings: yup
    .string()
    .required("La configuración JSON es requerida")
    .test('is-json', 'El texto debe ser un JSON válido', (value) => {
      if (!value) return true;
      try {
        JSON.parse(value);
        return true;
      } catch {
        return false;
      }
    }),
});

// --- Form Component ---
const FormServiceConfiguration = ({ onSuccess }: { onSuccess: () => void }) => {
  const { companies, fetchCompaniesList } = useCompaniesStore();
  const [branches, setBranches] = useState<Branch[]>([]);

  const { control, handleSubmit, watch, setValue } = useForm({
    resolver: yupResolver(configurationSchema),
    defaultValues: {
      bank_account_id: "",
      branch_id: "",
    //   settings: JSON.stringify({
    //     rif: "",
    //     bankAccount: "",
    //     businessName: "",
    //     affiliateCode: "",
    //   }, null, 2),
    },
  });

  const selectedBankAccountId = watch("bank_account_id");

  useEffect(() => {
    fetchCompaniesList();
  }, [fetchCompaniesList]);

  useEffect(() => {
    if (selectedBankAccountId) {
      const companyOfSelectedAccount = companies.find((company) =>
        company.company_bank_accounts?.some((account) => account.id === selectedBankAccountId)
      );
      setBranches(companyOfSelectedAccount?.branches || []);
      setValue("branch_id", ""); // Reset branch selection
    } else {
      setBranches([]);
    }
  }, [selectedBankAccountId, companies, setValue]);

  const onSubmit = async (data: { bank_account_id: string; branch_id: string; settings: string }) => {
    try {
      const payload = {
        ...data,
        settings: JSON.parse(data.settings), // Parse string to JSON before sending
      };
      console.log("Submitting data:", payload);
      toast.success("Configuración guardada con éxito");
      onSuccess();
    } catch {
      toast.error("Error al guardar la configuración");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ControlledSelect name="bank_account_id" control={control} label="Cuenta Bancaria de la Compañía">
        {companies.flatMap((company) =>
          company.company_bank_accounts
            ?.filter(
              (account): account is CompanyBankAccount & { number: string } =>
                Boolean(account.number)
            )
            .map((account) => (
              <SelectItem key={account.id} value={account.id}>
                {`${company.name} - ****${account.number.slice(-4)}`}
              </SelectItem>
            ))
        )}
      </ControlledSelect>
      <ControlledSelect name="branch_id" control={control} label="Sucursal" isDisabled={!selectedBankAccountId}>
         {branches.map((branch) => (
          <SelectItem key={branch.id} value={branch.id}>
            {branch.name}
          </SelectItem>
        ))}
      </ControlledSelect>
      
      <h3 className="text-md font-semibold pt-4">Ajustes Específicos (JSON)</h3>
      <ControlledTextarea 
        name="settings" 
        control={control}
        label="Configuración JSON"
        placeholder='{\n  "rif": "J123456789",\n  ...
}'
        rows={8}
       />

      <div className="flex justify-end pt-4">
        <Button type="submit" className="bg-green-500">Guardar</Button>
      </div>
    </form>
  );
};

// --- Main Component with Modal ---
export const ConfigureService = ({ data }: { data: Services }) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="h-8 w-8">
          <SettingsIcon className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Configurar Servicio: {data.name}</DialogTitle>
        </DialogHeader>
        <FormServiceConfiguration onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};
