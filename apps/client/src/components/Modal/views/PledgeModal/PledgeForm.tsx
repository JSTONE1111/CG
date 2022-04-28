import { useEffect, useMemo } from 'react';
import {
  SubmitErrorHandler,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form';
import * as SC from './style';
import { createPledgeFormSchema, PledgeFormValues } from './PledgeFormSchema';
import { PledgeAmountGroupInput } from './PledgeAmountGroupInput';
// import { toast } from 'react-toastify';
import { ethers } from 'ethers';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ObservableCommonGood,
  useAccountStore,
  useCommonGood,
  useCommonGoodStore,
} from '../../../../context';
import { PledgeQueryTask } from '../../../../context/mobx/Queries';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { toast } from 'react-toastify';

function usePledgeFormSchema(commonGood: ObservableCommonGood): {
  form: UseFormReturn<PledgeFormValues>;
  onSubmit: SubmitHandler<PledgeFormValues>;
  onInvalid?: SubmitErrorHandler<PledgeFormValues>;
} {
  const { contractToken } = commonGood.metadata;
  const suggestedPledgeAmounts = commonGood.metadata?.suggestedPledgeAmounts;
  const newPledgeFormSchema = useMemo(
    () => createPledgeFormSchema({ contractToken, suggestedPledgeAmounts }),
    [contractToken, suggestedPledgeAmounts]
  );
  const form = useForm<PledgeFormValues>({
    resolver: zodResolver(newPledgeFormSchema),
  });
  const accountStore = useAccountStore();
  const commonGoodStore = useCommonGoodStore();
  const task = useLocalObservable(() => {
    const task = new PledgeQueryTask();
    task.onSuccess = async () => {
      commonGoodStore?.commonGoodTask.refetch();
    };
    return task;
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
        pledgeAmount = ethers.utils.formatUnits(
          suggestedPledgeAmounts[suggestionIndex],
          contractToken?.decimals || 0
        );
      }
    }
    return pledgeAmount;
  }

  useEffect(() => {
    if (task.isLoading) {
      form.clearErrors();
    }
    // setSubmitting
    //    isLoading: task.isLoading,
    // error: task.error,
  }, [task, form]);

  async function onSubmit(values: PledgeFormValues) {
    // const { comment } = values;
    await task.fetch({
      contractAddress: commonGood.address,
      accountConnection: accountStore.connection!,
      token: commonGood.metadata.contractToken,
      amount: getPledgeAmount(values),
    });
    if (task.isError) {
      let message = 'Failed';
      if (task.error instanceof Error) {
        message = task.error.message;
      }
      toast.error(message, {
        position: 'top-center',
      });
    }
    // TODO: add followup function that pushes the comment into an api.
  }

  return {
    form,
    onSubmit,
  };
}

export const PledgeForm = observer(() => {
  const commonGood = useCommonGood();
  const { form, onSubmit, onInvalid } = usePledgeFormSchema(commonGood);
  const {
    control,
    formState: { isSubmitting },
  } = form;

  return (
    <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit, onInvalid)}>
      <SC.PledgeAmountFrame>
        <PledgeAmountGroupInput form={form} />
        <SC.PledgeCommentField
          name="comment"
          control={control}
          label="Comment"
          variant="outlined"
          multiline
          rows={4}
        />
      </SC.PledgeAmountFrame>
      <SC.ModalPledgeButton
        disabled={isSubmitting}
        variant="contained"
        type="submit"
      >
        Pledge To This Project
      </SC.ModalPledgeButton>
    </form>
  );
});
