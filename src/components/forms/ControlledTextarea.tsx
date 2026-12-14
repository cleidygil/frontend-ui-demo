"use client";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import React from "react";
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
} from "react-hook-form";

interface ControlledTextareaProps<
  TFieldValues extends FieldValues,
  TContext,
  TTransformedValues extends FieldValues,
>
  extends Omit<React.ComponentProps<typeof Textarea>, "name"> {
  control: Control<TFieldValues, TContext, TTransformedValues>;
  name: Path<TFieldValues>;
  errors?: FieldError;
  label?: string;
  labelPlacement?: string;
}

export const ControlledTextarea = <
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues extends FieldValues = TFieldValues,
>({
  control,
  name,
  errors,
  label,
  labelPlacement,
  ...rest
}: ControlledTextareaProps<TFieldValues, TContext, TTransformedValues>) => {
  return (
    <div>
      <Controller<TFieldValues, Path<TFieldValues>, TTransformedValues>
        name={name}
        control={control}
        render={({ field }) => (
          <div
            className="grid w-full items-center gap-2 text-neutral-700"
            data-label-placement={labelPlacement}
          >
            {label && <Label htmlFor={name}>{label}</Label>}
            <Textarea
              {...field}
              {...rest}
              autoFocus
              className={!!errors ? "border" : "w-full"}
            />
          </div>
        )}
      />
      {!!errors && (
        <span className="text-xs text-red-500 mx-1">{errors.message}</span>
      )}
    </div>
  );
};
