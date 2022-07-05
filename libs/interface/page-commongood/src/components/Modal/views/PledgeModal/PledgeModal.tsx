import { useContext, useEffect } from 'react';
import { observer, Observer } from 'mobx-react-lite';
import { useWatch } from 'react-hook-form';
import { CloseIcon, DonateIcon } from './images';
import { ModalContext } from '../../../../contexts/ModalContext';
import { useCommonGoodStore } from '@commongood/interface/components';
import { usePledgeFormSchema } from './usePledgeFormSchema';
import { QuestionIcon } from '../../../AppBar/images';

import { getAmountFormatter } from '@commongood/shared/utils';
import * as SC from './style';

export const PledgeModal = observer(() => {
  const modalContext = useContext(ModalContext);
  const commonGoodStore = useCommonGoodStore();
  const { commonGood, pledgeStore, accountStore } = commonGoodStore;
  const { form, onSubmit, onInvalid } = usePledgeFormSchema();
  const { control } = form;
  const amountOption = useWatch({ control, name: 'amountOption' });
  const formatAmount = getAmountFormatter(commonGood.pledgeToken);

  useEffect(() => {
    if (pledgeStore.task.isSuccess) {
      modalContext.handleClose();
      pledgeStore.reset();
    }
  }, [modalContext, pledgeStore, pledgeStore.task.isSuccess]);

  function onModalClose() {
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
            <form
              autoComplete="off"
              onSubmit={form.handleSubmit(onSubmit, onInvalid)}
            >
              <SC.PledgeAmountFrame>
                <>
                  <SC.AmountLabelWrapper>
                    <SC.AmountLabel>
                      Pledge amount ({commonGood.pledgeToken.symbol} tokens)
                    </SC.AmountLabel>
                    <QuestionIcon />
                  </SC.AmountLabelWrapper>
                  <SC.PledgeOptionsButtonGroup
                    control={control}
                    name="amountOption"
                    exclusive
                  >
                    {commonGood.suggestedPledgeAmounts.map(
                      (pledgeAmount, i) => (
                        <SC.PledgeOptionToggleButton
                          key={i}
                          value={`suggested-${i}`}
                          sx={{
                            opacity:
                              amountOption === 'custom' ||
                              pledgeStore.task.isLoading
                                ? 0.5
                                : 1,
                          }}
                        >
                          {formatAmount(pledgeAmount)}
                        </SC.PledgeOptionToggleButton>
                      )
                    )}
                    <SC.PledgeOptionToggleButton
                      value="custom"
                      disabled={
                        pledgeStore.task.isLoading || !accountStore.connected
                      }
                    >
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
                <SC.PledgeCommentField
                  name="comment"
                  control={control}
                  label="Comment"
                  variant="outlined"
                  multiline
                  rows={4}
                  disabled={
                    pledgeStore.task.isLoading || !accountStore.connected
                  }
                />
              </SC.PledgeAmountFrame>
              <SC.ModalPledgeButton
                disabled={pledgeStore.task.isLoading || !accountStore.connected}
                variant="contained"
                type="submit"
                loading={pledgeStore.task.isLoading}
                loadingPosition="end"
              >
                {pledgeStore.task.isLoading
                  ? 'Pledging'
                  : `Pledge ${commonGood.title}`}
              </SC.ModalPledgeButton>
            </form>
          </SC.ModalGutter>
        </SC.ModalLeftPanel>
        <SC.ModalSeparator />
        <SC.ModalRightPanel>
          <SC.CloseButton onClick={onModalClose}>
            <CloseIcon />
          </SC.CloseButton>
          <SC.ModalGutter>
            <Observer>
              {() => <SC.ModalMetaTitle>{commonGood.title}</SC.ModalMetaTitle>}
            </Observer>
            <SC.ModalMetaSubTitle>General Description</SC.ModalMetaSubTitle>
            <Observer>
              {() => (
                <SC.ModalMetaText>{commonGood.description}</SC.ModalMetaText>
              )}
            </Observer>
            <SC.ModalMetaSubTitle>Objectives</SC.ModalMetaSubTitle>
            <Observer>
              {() => (
                <SC.ModalMetaText>{commonGood.objectives}</SC.ModalMetaText>
              )}
            </Observer>
          </SC.ModalGutter>
        </SC.ModalRightPanel>
      </SC.ModalContent>
    </SC.PledgeModal>
  );
});
