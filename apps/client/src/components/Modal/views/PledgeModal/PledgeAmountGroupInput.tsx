import { UseFormReturn, useWatch } from 'react-hook-form';
import { observer } from 'mobx-react-lite';
import { QuestionIcon } from '../../../CommonGoodScreen/AppBar/images';
import * as SC from './style';
import { PledgeFormValues } from './PledgeFormSchema';
import { useCommonGood } from '../../../../context';
import { getAmountFormatter } from '../../../../context/mobx/Logic/PledgeTokenLogic';

export const PledgeAmountGroupInput = observer(
  ({ form }: { form: UseFormReturn<PledgeFormValues> }) => {
    const commonGood = useCommonGood();
    const { control } = form;
    const amountOption = useWatch({ control, name: 'amountOption' });
    const formatAmount = getAmountFormatter(commonGood.metadata.contractToken);
    return (
      <>
        <SC.AmountLabelWrapper>
          <SC.AmountLabel>
            Pledge amount ({commonGood.metadata.contractToken.symbol} tokens)
          </SC.AmountLabel>
          <QuestionIcon />
        </SC.AmountLabelWrapper>
        <SC.PledgeOptionsButtonGroup
          control={control}
          name="amountOption"
          exclusive
        >
          {commonGood.metadata.suggestedPledgeAmounts.map((pledgeAmount, i) => {
            return (
              <SC.PledgeOptionToggleButton key={i} value={`suggested-${i}`}>
                {formatAmount(pledgeAmount)}
              </SC.PledgeOptionToggleButton>
            );
          })}
          <SC.PledgeOptionToggleButton value="custom">
            Write Amount
          </SC.PledgeOptionToggleButton>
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
);
