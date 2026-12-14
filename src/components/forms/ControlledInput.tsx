"use client";

import { Input, type InputProps } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from "react-hook-form";

interface ControlledInputProps<
  TFieldValues extends FieldValues,
  TContext,
  TTransformedValues extends FieldValues,
>
  extends Omit<InputProps, "name"> {
  control: Control<TFieldValues, TContext, TTransformedValues>;
  name: Path<TFieldValues>;
  errors?: FieldError;
  label?: string;
}

export const ControlledInput = <
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues extends FieldValues = TFieldValues,
>({
  control,
  name,
  label,
  errors,
  labelPlacement,
  isReadOnly,
  ...rest
}: ControlledInputProps<TFieldValues, TContext, TTransformedValues>) => {
  return (
    <Controller<TFieldValues, Path<TFieldValues>, TTransformedValues>
      name={name}
      control={control}
      render={({ field }) => (
        <div className="grid w-full  items-center gap-2 text-neutral-700">
          {label && <Label htmlFor={name}>{label}</Label>}
          <Input
            {...field}
            {...rest}
            labelPlacement={labelPlacement}
            isReadOnly={isReadOnly}
            value={field.value || ""} // Prevent uncontrolled to controlled warning
            isInvalid={!!errors}
            errorMessage={errors?.message}
            autoFocus
          />
        </div>
      )}
    />
  );
};
