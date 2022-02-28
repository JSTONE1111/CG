import { useContext, useMemo } from 'react';
import { toast } from 'react-toastify';
import { ethers } from 'ethers';
import {
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
  UseFormReturn,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CommonGoodContext } from '../../../../context/CommonGoodContext';
import { QuestionIcon } from '../../../AppBar/images';
import { ModalContext } from '../../../Modal';
import { Web3Context } from '../../../../web3';
import { CloseIcon, DonateIcon } from './images';
import { usePledgeToken, PledgeToken } from '../../../../hooks/usePledgeToken';
import * as SC from './style';

const amountOptionSchema = z
  .string({
    required_error: 'An option must be selected',
  })
  .regex(/(custom|suggested-\d+$)/m, 'An option must be selected');
const basePledgeFormSchema = z
  .object({
    amountOption: amountOptionSchema,
    amount: z.string().optional(),
    comment: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.amountOption === 'custom' && (data.amount || '').length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Amount is required',
        path: ['amount'], // path of error
      });
    }
  });

type CreatePledgeFormSchemaParams = {
  suggestedPledgeAmounts?: string[];
  pledgeToken?: PledgeToken;
};

function createPledgeFormSchema({
  suggestedPledgeAmounts,
  pledgeToken,
}: CreatePledgeFormSchemaParams) {
  return basePledgeFormSchema.and(
    z.object({
      amountOption: amountOptionSchema.superRefine((value, ctx) => {
        const suggestedMatch = value.match(/^suggested-(\d+)$/);
        if (!suggestedMatch) {
          return;
        }
        if (!suggestedPledgeAmounts) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Invalid pledge amount',
          });
          return;
        }
        const suggestionIndex = parseInt(suggestedMatch[1], 10);
        let amountBn: ethers.BigNumber | undefined = undefined;
        try {
          amountBn = ethers.utils.parseUnits(
            suggestedPledgeAmounts[suggestionIndex],
            pledgeToken?.decimals
          );
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Invalid pledge amount',
          });
          return;
        }
        if (amountBn.lte(0)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Invalid pledge amount',
          });
        }
      }),
      amount: z
        .string()
        .superRefine((value, ctx) => {
          let amountBn: ethers.BigNumber | undefined = undefined;
          try {
            amountBn = ethers.utils.parseUnits(value, pledgeToken?.decimals);
          } catch {
            ctx.addIssue({
              code: z.ZodIssueCode.invalid_string,
              message: 'Failed to parse input amount',
              validation: 'regex',
            });
            return;
          }
          if (amountBn.lte(0)) {
            ctx.addIssue({
              code: z.ZodIssueCode.invalid_string,
              message: 'Amount must be greater than 0',
              validation: 'regex',
            });
          }
        })
        .optional(),
    })
  );
}

type PledgeFormValues = z.infer<typeof basePledgeFormSchema>;

type PledgeAmountGroupInputProps = {
  form: UseFormReturn<PledgeFormValues>;
  pledgeToken?: PledgeToken;
};

function PledgeAmountGroupInput({
  form,
  pledgeToken,
}: PledgeAmountGroupInputProps) {
  const { watch, control } = form;
  const amountOption = watch('amountOption');
  const commonGood = useContext(CommonGoodContext);
  const suggestedPledgeAmounts =
    commonGood.data.metadata?.suggestedPledgeAmounts || [];
  const formatAmount = (amount: string) => {
    return ethers.utils
      .formatUnits(amount, pledgeToken?.decimals || 0)
      .replace(/\.0+$/, '');
  };
  return (
    <>
      <SC.AmountLabelWrapper>
        <SC.AmountLabel>
          Pledge amount ({pledgeToken?.symbol} tokens)
        </SC.AmountLabel>
        <QuestionIcon />
      </SC.AmountLabelWrapper>
      <SC.PledgeOptionsButtonGroup
        control={control}
        name="amountOption"
        exclusive
      >
        {suggestedPledgeAmounts.map((pledgeAmount, i) => {
          return (
            <SC.PledeOptionToggleButton key={i} value={`suggested-${i}`}>
              {formatAmount(pledgeAmount)}
            </SC.PledeOptionToggleButton>
          );
        })}
        <SC.PledeOptionToggleButton value="custom">
          Write Amount
        </SC.PledeOptionToggleButton>
      </SC.PledgeOptionsButtonGroup>
      {amountOption === 'custom' && (
        <SC.PledgeAmountField
          name="amount"
          control={control}
          label="Amount"
          variant="outlined"
          // eslint-disable-next-line no-useless-escape
          inputProps={{
            inputMode: 'numeric',
            pattern: '^(([0-9]*)|(([0-9]*).([0-9]*)))$',
          }}
        />
      )}
    </>
  );
}

type PledgeFormProps = {
  form: UseFormReturn<PledgeFormValues>;
  pledgeToken?: PledgeToken;
  onSubmit: SubmitHandler<PledgeFormValues>;
  onInvalid?: SubmitErrorHandler<PledgeFormValues>;
};

function PledgeForm({
  form,
  pledgeToken,
  onInvalid,
  onSubmit,
}: PledgeFormProps) {
  const {
    control,
    formState: { isSubmitting },
  } = form;
  return (
    <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit, onInvalid)}>
      <SC.PledgeAmountFrame>
        <PledgeAmountGroupInput form={form} pledgeToken={pledgeToken} />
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
}

function PledgeModal() {
  const modalContext = useContext(ModalContext);
  const pledgeToken = usePledgeToken();
  const commonGood = useContext(CommonGoodContext);
  const suggestedPledgeAmounts =
    commonGood.data.metadata?.suggestedPledgeAmounts;
  const newPledgeFormSchema = useMemo(
    () => createPledgeFormSchema({ pledgeToken, suggestedPledgeAmounts }),
    [pledgeToken, suggestedPledgeAmounts]
  );
  const pledgeForm = useForm<PledgeFormValues>({
    resolver: zodResolver(newPledgeFormSchema),
  });
  const { pledge } = useContext(Web3Context);
  const { metadata } = commonGood.data;

  const handleSubmit: SubmitHandler<PledgeFormValues> = async (values) => {
    function getPledgeAmount() {
      /**
       * If the user has selected a suggested amount, use that.
       * Otherwise, use the custom amount.
       */
      const { amountOption, amount } = values;
      let pledgeAmount = '';
      if (amountOption === 'custom' && amount) {
        pledgeAmount = amount;
      } else if (
        amountOption.startsWith('suggested') &&
        suggestedPledgeAmounts
      ) {
        const suggestedMatch = amountOption.match(/^suggested-(\d+)$/);
        if (suggestedMatch) {
          const suggestionIndex = parseInt(suggestedMatch[1], 10);
          pledgeAmount = ethers.utils.formatUnits(
            suggestedPledgeAmounts[suggestionIndex],
            pledgeToken?.decimals || 0
          );
        }
      }
      return pledgeAmount;
    }

    const { comment } = values;
    const pledgeAmount = getPledgeAmount();

    try {
      const response = await pledge(
        pledgeAmount,
        comment || '',
        commonGood.address
      );
      if (!response.success) {
        toast.error(response?.error?.message, { position: 'top-center' });
      } else {
        toast.success(`Pledge successful`);
        commonGood.refresh();
        modalContext.handleClose();
      }
    } catch (error) {
      console.error(error);
    }
  };

  function onModalClose() {
    // Prevent the modal from closing if the form is submitting
    if (pledgeForm.formState.isSubmitting) {
      return;
    }
    modalContext.handleClose();
  }

  return (
    <SC.PledgeModal open={modalContext.open} onClose={onModalClose}>
      <SC.ModalContent>
        <SC.ModalLeftPanel>
          <SC.ModalGutter>
            <SC.PledgeFrame>
              <SC.PledgeHeader>
                <DonateIcon />
                <SC.PledgeKey>Pledge to this project</SC.PledgeKey>
              </SC.PledgeHeader>
            </SC.PledgeFrame>
            <PledgeForm
              form={pledgeForm}
              pledgeToken={pledgeToken}
              onSubmit={handleSubmit}
            />
          </SC.ModalGutter>
        </SC.ModalLeftPanel>
        <SC.ModalSeparator />
        <SC.ModalRightPanel>
          <SC.CloseButton onClick={onModalClose}>
            <CloseIcon />
          </SC.CloseButton>
          <SC.ModalGutter>
            <SC.ModalMetaTitle>{metadata?.title}</SC.ModalMetaTitle>
            <SC.ModalMetaSubTitle>General Description</SC.ModalMetaSubTitle>
            <SC.ModalMetaText>{metadata?.description}</SC.ModalMetaText>
            <SC.ModalMetaSubTitle>Objectives</SC.ModalMetaSubTitle>
            <SC.ModalMetaText>{metadata?.objectives}</SC.ModalMetaText>
          </SC.ModalGutter>
        </SC.ModalRightPanel>
      </SC.ModalContent>
    </SC.PledgeModal>
  );
}

export default PledgeModal;
