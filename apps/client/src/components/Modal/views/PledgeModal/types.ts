import {
  SubmitErrorHandler,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form';
import { PledgeFormValues } from '@commongood/shared/schema';

export interface PledgeFormType {
  form: UseFormReturn<PledgeFormValues>;
  onSubmit: SubmitHandler<PledgeFormValues>;
  onInvalid?: SubmitErrorHandler<PledgeFormValues>;
}
