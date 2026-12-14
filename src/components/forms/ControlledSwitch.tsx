'use client';

import { Switch } from '@/components/ui/switch';
import React from 'react';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';

interface ControlledSwitchProps<
  TFieldValues extends FieldValues,
  TContext,
  TTransformedValues extends FieldValues,
> extends Omit<React.ComponentProps<typeof Switch>, 'name' | 'onChange' | 'checked'> {
  control: Control<TFieldValues, TContext, TTransformedValues>;
  name: Path<TFieldValues>;
  label: string;
  onChange?: (checked: boolean) => void;
}

export const ControlledSwitch = <
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues extends FieldValues = TFieldValues,
>({
  control,
  name,
  label,
  onChange,
  ...rest
}: ControlledSwitchProps<TFieldValues, TContext, TTransformedValues>) => {
  return (
    <Controller<TFieldValues, Path<TFieldValues>, TTransformedValues>
      name={name}
      control={control}
      render={({ field }) => (
        <div className="flex items-center gap-2">
          <Switch
            {...field}
            {...rest}
            checked={field.value}
            onCheckedChange={(checked) => {
              field.onChange(checked); // Actualiza el valor en react-hook-form
              onChange?.(checked);    // Llama a la función del padre si existe
            }}
          />
          <label htmlFor={name} className="text-sm font-medium leading-none">
            {label}
          </label>
        </div>
      )}
    />
  );
};