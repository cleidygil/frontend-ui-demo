"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React from "react";
import {
  Controller,
  Control,
  FieldValues,
  Path,
  FieldError,
} from "react-hook-form";

// Hacemos que las props sean genéricas para una máxima seguridad de tipos
interface ControlledSelectProps<
  TFieldValues extends FieldValues,
  TContext,
  TTransformedValues extends FieldValues,
>
  extends Omit<React.ComponentProps<typeof Select>, "name"> {
  control: Control<TFieldValues, TContext, TTransformedValues>;
  name: Path<TFieldValues>; // 'Path' asegura que el 'name' exista en los datos del formulario
  errors?: FieldError;
  children: React.ReactNode;
  label?: string;
  labelPlacement?: string;
  placeholder?: string;
  className?: string;
  isDisabled?: boolean;
}

// Hacemos que el componente sea genérico
export const ControlledSelect = <
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues extends FieldValues = TFieldValues,
>({
  control,
  name,
  errors,
  children,
  label,
  labelPlacement,
  placeholder,
  className,
  isDisabled,
}: ControlledSelectProps<TFieldValues, TContext, TTransformedValues>) => {
  return (
    <Controller<TFieldValues, Path<TFieldValues>, TTransformedValues>
      name={name}
      control={control}
      render={({ field }) => (
        <div
          className="grid w-full items-center gap-2 text-neutral-700"
          data-label-placement={labelPlacement}
        >
          {label && <Label htmlFor={name}>{label}</Label>}
          <Select
            {...field}
            disabled={isDisabled}
            onValueChange={field.onChange}
            value={String(field.value)}
          >
            <SelectTrigger
              className={`${!!errors ? "border-red-500 " : ""}w-full ${className || ""}`}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>{children}</SelectContent>
          </Select>
        </div>
      )}
    />
  );
};
