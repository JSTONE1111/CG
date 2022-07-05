import { useEffect } from 'react';
import {
  SubmitErrorHandler,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import {
  PledgeFormValues,
  createPledgeFormSchema,
} from '@commongood/shared/schema';
import { getAmountFormatter } from '@commongood/shared/utils';

import {
  useCommonGood,
  useCommonGoodStore,
} from '@commongood/interface/components';

export function usePledgeFormSchema(): {
  form: UseFormReturn<PledgeFormValues>;
  onSubmit: SubmitHandler<PledgeFormValues>;
  onInvalid?: SubmitErrorHandler<PledgeFormValues>;
} {
  const { pledgeStore, commonGood } = useCommonGoodStore();
  const { suggestedPledgeAmounts } = useCommonGood();
  const schema = createPledgeFormSchema({
    // @ts-ignore
    pledgeToken: commonGood.pledgeToken,
    suggestedPledgeAmounts: commonGood?.suggestedPledgeAmounts,
  });
  const form = useForm<PledgeFormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (pledgeStore.task.isLoading) {
      form.clearErrors();
    }
    // setSubmitting
    //    isLoading: task.isLoading,
    // error: task.error,
  }, [pledgeStore.task.isLoading, form]);

  useEffect(() => {
    form.setError(
      form.getValues().amountOption === 'custom' ? 'amount' : 'amountOption',
      pledgeStore.task.isError
        ? {
            message:
              pledgeStore.task.error instanceof Error
                ? pledgeStore.task.error.message
                : 'Transaction Failed',
          }
        : {}
    );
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
  }, [form, pledgeStore.task.error, pledgeStore.task.isError]);

  async function onSubmit(values: PledgeFormValues) {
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
        const formatAmount = getAmountFormatter(commonGood.pledgeToken);
        pledgeAmount = formatAmount(suggestedPledgeAmounts[suggestionIndex]);
      }
    }

    pledgeStore.pledge(pledgeAmount, values.comment);
  }

  return {
    form,
    onSubmit,
  };
}
