import React from 'react';
import TextField, { TextFieldProps } from '@mui/material/TextField';

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
}

const inputRegex = RegExp(`^\\d*(?:\\\\[.])?\\d*$`); // match escaped "." characters via in a non-capturing group

export type CurrencyAmountFieldProps = TextFieldProps;

export function CurrencyAmountField({
  placeholder,
  onChange,
  ...props
}: CurrencyAmountFieldProps) {
  return (
    <TextField
      type="text"
      inputMode="decimal"
      autoComplete="off"
      autoCorrect="off"
      spellCheck="false"
      placeholder={placeholder || '0.0'}
      onChange={(event) => {
        // replace commas with periods, because we exclusively uses period as the decimal separator
        const nextUserInput = event.target.value.replace(/,/g, '.');
        if (
          onChange &&
          (nextUserInput === '' || inputRegex.test(escapeRegExp(nextUserInput)))
        ) {
          event.target.value = nextUserInput;
          onChange(event);
        }
      }}
      {...props}
      inputProps={{
        pattern: '^[0-9]*[.,]?[0-9]*$',
        minLength: 1,
        maxLength: 79,
        ...props.inputProps,
      }}
    />
  );
}
