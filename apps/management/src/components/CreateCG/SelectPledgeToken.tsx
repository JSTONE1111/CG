import { MenuItem, Select } from '@mui/material';
import { env } from '../../env';

export const SelectPledgeToken: React.VFC<{
  items: string[];
  field: unknown;
  form: unknown;
}> = ({ field, form, ...props }) => (
  <Select {...field} {...props}>
    {env.pledgeTokens
      .map(({ address }) => address)
      .map((address) => (
        <MenuItem key={address} value={address}>
          {address}
        </MenuItem>
      ))}
  </Select>
);
