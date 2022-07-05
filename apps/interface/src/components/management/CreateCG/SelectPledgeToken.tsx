import { MenuItem, Select } from '@mui/material';
import { pledgeTokens } from '@commongood/shared/schema';

export const SelectPledgeToken: React.VFC<{
  items: string[];
  field: Record<string, unknown>;
  form: Record<string, unknown>;
}> = ({ field, form, ...props }) => (
  <Select {...field} {...props}>
    {pledgeTokens
      .map(({ address }) => address)
      .map((address) => (
        <MenuItem key={address} value={address}>
          {address}
        </MenuItem>
      ))}
  </Select>
);
