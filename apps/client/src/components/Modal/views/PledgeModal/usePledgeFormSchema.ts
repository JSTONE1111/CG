import { usePledgeToCommonTask } from './../../../../context/CommonGoodHooks';
import { useEffect } from 'react';
import {
  SubmitErrorHandler,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ObservableCommonGood } from '@commongood/shared/models';
import { toast } from 'react-toastify';
import {
  PledgeFormValues,
  createPledgeFormSchema,
} from '@commongood/shared/schema';
import { useCommonGood } from './../../../../context';

export function usePledgeFormSchema(commonGood: ObservableCommonGood): {
  form: UseFormReturn<PledgeFormValues>;
  onSubmit: SubmitHandler<PledgeFormValues>;
  onInvalid?: SubmitErrorHandler<PledgeFormValues>;
} {
  const pledgeStore = usePledgeToCommonTask();
  const {
    metadata: { suggestedPledgeAmounts },
  } = useCommonGood();
  const schema = createPledgeFormSchema({
    pledgeToken: commonGood.metadata.pledgeToken,
    suggestedPledgeAmounts: commonGood.metadata?.suggestedPledgeAmounts,
  });
  const form = useForm<PledgeFormValues>({
    resolver: zodResolver(schema),
  });

  function getPledgeAmount(values: PledgeFormValues) {
    /**
     * If the user has selected a suggested amount, use that.
     * Otherwise, use the custom amount.
     */
    const { amountOption, amount } = values;
    let pledgeAmount = '';
    if (amountOption === 'custom' && amount) {
      pledgeAmount = amount;
    } else if (amountOption.startsWith('suggested') && suggestedPledgeAmounts) {
      const suggestedMatch = amountOption.match(/^suggested-(\d+)$/);
      if (suggestedMatch) {
        const suggestionIndex = parseInt(suggestedMatch[1], 10);
        pledgeAmount = suggestedPledgeAmounts[suggestionIndex];
      }
    }
    return pledgeAmount;
  }

  useEffect(() => {
    if (pledgeStore.task.isLoading) {
      form.clearErrors();
    }
    // setSubmitting
    //    isLoading: task.isLoading,
    // error: task.error,
  }, [pledgeStore.task.isLoading, form]);

  useEffect(() => {
    if (pledgeStore.task.isError) {
      toast.error(
        pledgeStore.task.error instanceof Error
          ? pledgeStore.task.error.message
          : 'Failed',
        {
          position: 'top-center',
        }
      );
    }
  }, [pledgeStore.task.error, pledgeStore.task.isError]);

  async function onSubmit(values: PledgeFormValues) {
    // const { comment } = values;
    pledgeStore.pledge(getPledgeAmount(values));
  }

  return {
    form,
    onSubmit,
  };
}
