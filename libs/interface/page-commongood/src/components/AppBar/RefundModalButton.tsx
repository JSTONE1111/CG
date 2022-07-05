import * as SC from './style';
import { RefundPledgeModal } from '../Modal';
import { observer } from 'mobx-react-lite';
import {
  ModalContext,
  ModalContextProvider,
} from '../../contexts/ModalContext';
import { useCommonGoodStore } from '@commongood/interface/components';

export const RefundModalButton = observer(() => {
  const { refundStore } = useCommonGoodStore();

  if (!refundStore.canRefund) {
    return null;
  }

  return (
    <ModalContextProvider>
      <>
        <ModalContext.Consumer>
          {({ handleOpen }) => (
            <SC.PledgeButton
              variant="contained"
              onClick={() => {
                handleOpen();
              }}
            >
              Refund
            </SC.PledgeButton>
          )}
        </ModalContext.Consumer>
        <RefundPledgeModal store={refundStore} />
      </>
    </ModalContextProvider>
  );
});
