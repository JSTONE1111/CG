import InputAdornment from '@mui/material/InputAdornment';
import { useToken } from '../hooks/useToken';
import {
  CurrencyAmountField,
  CurrencyAmountFieldProps,
} from './CurrencyAmountField';

export function TokenAmountField({
  token: tokenAddress,
  ...props
}: { token: string } & CurrencyAmountFieldProps) {
  const token = useToken(tokenAddress);
  return (
    <CurrencyAmountField
      {...props}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">{token?.symbol}</InputAdornment>
        ),
        ...props.InputProps,
      }}
    />
  );
}
