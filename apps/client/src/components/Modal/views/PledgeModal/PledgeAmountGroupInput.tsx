import { UseFormReturn, useWatch } from 'react-hook-form';
import { observer } from 'mobx-react-lite';
import { QuestionIcon } from '../../../CommonGoodScreen/AppBar/images';
import * as SC from './style';
import { PledgeFormValues } from '@commongood/shared/schema';
import { useCommonGood } from '../../../../context';
import { getAmountFormatter } from '@commongood/shared/utils';

export const PledgeAmountGroupInput: React.VFC<{
  form: UseFormReturn<PledgeFormValues>;
}> = observer(({ form }) => {
  const commonGood = useCommonGood();
  const { control } = form;
  const amountOption = useWatch({ control, name: 'amountOption' });
  const formatAmount = getAmountFormatter(commonGood.metadata.pledgeToken);
  return (
    <>
      <SC.AmountLabelWrapper>
        <SC.AmountLabel>
          Pledge amount ({commonGood.metadata.pledgeToken.symbol} tokens)
        </SC.AmountLabel>
        <QuestionIcon />
      </SC.AmountLabelWrapper>
      <SC.PledgeOptionsButtonGroup
        control={control}
        name="amountOption"
        exclusive
      >
        {commonGood.metadata.suggestedPledgeAmounts.map((pledgeAmount, i) => (
          <SC.PledgeOptionToggleButton key={i} value={`suggested-${i}`}>
            {formatAmount(pledgeAmount)}
          </SC.PledgeOptionToggleButton>
        ))}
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
});
