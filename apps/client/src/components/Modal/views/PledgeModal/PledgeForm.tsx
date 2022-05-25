import * as SC from './style';
import { PledgeAmountGroupInput } from './PledgeAmountGroupInput';
// import { toast } from 'react-toastify';
import { useAccountStore, useCommonGood } from '../../../../context';

import { observer } from 'mobx-react-lite';
import { usePledgeFormSchema } from './usePledgeFormSchema';

export const PledgeForm = observer(() => {
  const commonGood = useCommonGood();
  const { connected } = useAccountStore();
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
        disabled={isSubmitting || !connected}
        variant="contained"
        type="submit"
      >
        {`Pledge ${commonGood.title}`}
      </SC.ModalPledgeButton>
    </form>
  );
});
