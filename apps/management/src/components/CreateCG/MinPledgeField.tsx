import { ErrorMessage, Field, useFormikContext } from 'formik';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { useToken } from '../../hooks/useToken';
import { CGCreateData } from '../../api/types';

export function MinPledgeField() {
  const { values } = useFormikContext<CGCreateData>();
  const token = useToken(values.pledgeToken);
  return (
    <div>
      <Field
        as={TextField}
        label="Min pledge"
        name="minPledge"
        type="number"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">{token?.symbol}</InputAdornment>
          ),
        }}
      />
      <ErrorMessage name="minPledge" component="div" />
    </div>
  );
}
