import InputAdornment from '@mui/material/InputAdornment';
import { env } from '../../env';

import {
  CurrencyAmountField,
  CurrencyAmountFieldProps,
} from '../CurrencyAmountField';

export const TokenAmountField: React.VFC<
  { pledgeTokenAddress: string } & CurrencyAmountFieldProps
> = ({ pledgeTokenAddress, ...props }) => {
  return (
    <CurrencyAmountField
      {...props}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            {
              env.pledgeTokens.find(
                (pledgeToken) => pledgeToken.address === pledgeTokenAddress
              )?.symbol
            }
          </InputAdornment>
        ),
        ...props.InputProps,
      }}
    />
  );
};
