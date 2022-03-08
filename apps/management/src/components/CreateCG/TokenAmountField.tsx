import InputAdornment from '@mui/material/InputAdornment';
import { PledgeTokenInfo } from '../../api/types';
import {
  CurrencyAmountField,
  CurrencyAmountFieldProps,
} from '../CurrencyAmountField';

export const TokenAmountField: React.VFC<
  { pledgeTokenInfo: PledgeTokenInfo } & CurrencyAmountFieldProps
> = ({ pledgeTokenInfo, ...props }) => {
  return (
    <CurrencyAmountField
      {...props}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            {pledgeTokenInfo.symbol}
          </InputAdornment>
        ),
        ...props.InputProps,
      }}
    />
  );
};
