import React from 'react';
import { Control, FieldError, useController } from 'react-hook-form';
import {
  FormControl,
  FormHelperText,
  FormLabel,
  ToggleButtonGroup,
  ToggleButtonGroupProps,
} from '@mui/material';

export type ToggleButtonGroupElementProps = ToggleButtonGroupProps & {
  helperText?: string;
  label?: string;
  name: string;
  required?: boolean;
  parseError?: (error: FieldError) => string;
  onChange?: (value: any) => void;
  control?: Control<any>;
};

export default function ToggleButtonGroupElement({
  helperText,
  label,
  name,
  parseError,
  required,
  control,
  onChange: onChangeProp,
  ...rest
}: ToggleButtonGroupElementProps): JSX.Element {
  const {
    field: { value, onChange },
    fieldState: { invalid, error },
  } = useController({
    name,
    rules: required ? { required: 'This field is required' } : undefined,
    control,
  });

  helperText = error
    ? typeof parseError === 'function'
      ? parseError(error)
      : error.message
    : helperText;

  const onGroupChange = (
    event: React.MouseEvent<HTMLElement, MouseEvent>,
    newValue: any
  ) => {
    onChange(newValue === null ? undefined : newValue);
    if (typeof onChangeProp === 'function') {
      onChangeProp(newValue);
    }
  };

  return (
    <FormControl error={invalid}>
      {label && (
        <FormLabel required={required} error={invalid}>
          {label}
        </FormLabel>
      )}
      <ToggleButtonGroup onChange={onGroupChange} value={value} {...rest} />
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
