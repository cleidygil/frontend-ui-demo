import React, { useEffect } from "react";
import { userSchema } from "./userSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { identification } from "@/app/helpers/data";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { SelectItem } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import Switch from "@mui/material/Switch";
import { ControlledSelect } from "@/components/forms/ControlledSelect";
import { ControlledInput } from "@/components/forms/ControlledInput";
import { useUserStore } from "@/app/store/settings/users/useDataStore";
import { useCompaniesStore } from "@/app/store/companies/companiesStore";

// Definir los roles disponibles
const availableRoles = [
  { id: "super-admin", name: "Administrador" },
  { id: "admin-company", name: "Administrador de Compañía" },
  { id: "user", name: "Usuario" },
];

export type FormUserData = {
  type?: string;
  identification?: string;
  name?: string;
  roles?: string;
  email?: string;
  parent_id?: string;
  company_id?: string;
  password?: string;
  password_confirmation?: string;
};
export type FormUserHandle = {
  submit: () => void;
};
type Props = {
  data?: Partial<FormUserData>;
  onSubmit: (data: FormUserData | object) => void;
};

// Esquema de validación con Yup

const FormUser = React.forwardRef<FormUserHandle, Props>(
  ({ data, onSubmit }, ref) => {
    const [isVisible, setIsVisible] = React.useState(false);
    const toggleVisibility = () => setIsVisible(!isVisible);
    const [isSelected, setIsSelected] = React.useState(false);
    const { users, fetchUsersList } = useUserStore();
    const { companies, fetchCompanies } = useCompaniesStore();

    const {
      control,
      handleSubmit,
      formState: { errors },
      setValue,
    } = useForm({
      resolver: yupResolver(userSchema),
      defaultValues: {
        type: "V",
      },
    });
    // Exponer la función de submit al componente padre
    React.useImperativeHandle(ref, () => ({
      submit: () => {
        handleSubmit(onSubmit, (errors) => {
          console.log("Errores de :", errors);
        })();
      },
    }));
    const typeItems = identification;

    //   Peticions
    useEffect(() => {
      fetchCompanies();
      fetchUsersList();
    }, [fetchCompanies, fetchUsersList]);

    useEffect(() => {
      if (data) {
        const firstChar = data?.identification?.charAt(0);
        const validacion =
          !!firstChar && typeItems.some((item) => item.label === firstChar);
        setValue("type", validacion ? firstChar : "V");
        setValue("identification", data?.identification?.slice(1) || "");
        setValue("name", data?.name || "");
        setValue("email", data?.email || "");
        setValue("roles", data?.roles || "");
        setValue("company_id", data?.company_id || "");
        setValue("parent_id", data?.parent_id || "");
      }
    }, [data, setValue, typeItems]);

    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)} className="grid space-y-2">
          <div className="flex items-center w-full space-x-2">
            <div>
              <ControlledSelect
                name="type"
                control={control}
                label="Tipo"
                placeholder="Tipo"
                errors={errors.type}
              >
                {typeItems.map((type) => (
                  <SelectItem key={type.label} value={type.label}>
                    {type.label}
                  </SelectItem>
                ))}
              </ControlledSelect>
            </div>
            <div className="w-full">
              <ControlledInput
                errors={errors.identification}
                name="identification"
                control={control}
                label="Identificacion"
                placeholder="Introduce la identificacion"
              />
            </div>
          </div>
          <div>
            <ControlledInput
              errors={errors.name}
              name="name"
              control={control}
              label="Nombre y Apellido"
              placeholder="Nombres y Apellidos"
            />
          </div>

          <div>
            {" "}
            <ControlledInput
              errors={errors.email}
              name="email"
              control={control}
              label="Correo electronico"
              placeholder="Correo electronico"
            />
          </div>
          <div>
            <ControlledSelect
              name="parent_id"
              control={control}
              label="Pertenece a"
              placeholder="Pertenece a"
              errors={errors.parent_id}
            >
              {users.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  {user.name}
                </SelectItem>
              ))}
            </ControlledSelect>
          </div>
          <div>
            <ControlledSelect
              name="company_id"
              control={control}
              label="Compañia"
              placeholder="Compañia"
              errors={errors.company_id}
            >
              {companies.map((company) => (
                <SelectItem key={company.id} value={String(company.id)}>
                  {company.name}
                </SelectItem>
              ))}
            </ControlledSelect>
          </div>
          <div>
            <ControlledSelect
              name="roles"
              control={control}
              label="Asignar rol"
              placeholder="Asignar rol"
              errors={errors.roles}
            >
              {availableRoles.map((role) => (
                <SelectItem key={role.id} value={role.id}>
                  {role.name}
                </SelectItem>
              ))}
            </ControlledSelect>
          </div>
          {data && (
            <div className="flex col-span-full items-center ">
              <Switch
                checked={isSelected}
                onChange={(_event, checked) => setIsSelected(checked)}
                name="changePassword"
                color="success"
              />
              <span className="text-sm text-neutral-700">
                Cambiar Contraseña
              </span>
            </div>
          )}
          {(data && isSelected) || data == undefined ? (
            <div className="grid lg:grid-cols-2  gap-1">
              <div>
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <>
                      <div className="relative flex items-center">
                        <Input
                          {...field}
                          placeholder="Ingresa tu contraseña"
                          type={isVisible ? "text" : "password"}
                          color="primary"
                          className={!!errors.password ? "border-red-500" : ""}
                        />
                        <button
                          type="button"
                          onClick={toggleVisibility}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {isVisible ? (
                            <FaEyeSlash className="text-gray-500" />
                          ) : (
                            <FaEye className="text-gray-500" />
                          )}
                        </button>
                      </div>
                    </>
                  )}
                />
                {!!errors.password && (
                  <span className="text-xs text-red-500 mx-1">
                    {errors.password?.message}
                  </span>
                )}
              </div>

              <div>
                <Controller
                  control={control}
                  name="password_confirmation"
                  render={({ field }) => (
                    <Input
                      {...field}
                      type={isVisible ? "text" : "password"}
                      autoFocus
                      placeholder="Confirmar contraseña"
                      className={
                        !!errors.password_confirmation ? "border-red-500" : ""
                      }
                    />
                  )}
                />
                {!!errors.password_confirmation && (
                  <span className="text-xs text-red-500 mx-1">
                    {errors.password_confirmation?.message}
                  </span>
                )}
              </div>
            </div>
          ) : null}
        </form>
      </>
    );
  }
);

FormUser.displayName = "FormUser";

export default FormUser;
