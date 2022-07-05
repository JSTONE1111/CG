import * as SC from './style';
// import { SuggestedPledgeAmountGroupInput } from './SuggestedPledgeAmountGroupInput';
import { PledgeAmountGroupInput } from './PledgeAmountGroupInput';
// import { toast } from 'react-toastify';

import { observer } from 'mobx-react-lite';
import { usePledgeFormSchema } from './usePledgeFormSchema';
import { useRootStore } from '../../../../../../feature-components/src';
import { useCommonGoodStore } from '@commongood/interface/components';

import { useEffect } from 'react';

export const PledgeForm = observer(() => {
  const { commonGood, pledgeStore } = useCommonGoodStore();
  const {
    accountStore: { connected },
  } = useRootStore();
  const { form, onSubmit, onInvalid } = usePledgeFormSchema();
  const { control } = form;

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
          disabled={pledgeStore.task.isLoading || !connected}
        />
      </SC.PledgeAmountFrame>
      <SC.ModalPledgeButton
        disabled={pledgeStore.task.isLoading || !connected}
        variant="contained"
        type="submit"
        loading={pledgeStore.task.isLoading}
        loadingPosition={'end'}
      >
        {pledgeStore.task.isLoading ? 'Pledging' : `Pledge ${commonGood.title}`}
      </SC.ModalPledgeButton>
    </form>
  );
});
