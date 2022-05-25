import {
  ModalContextProvider,
  ModalContext,
  useCommonGoodRefundable,
} from '../../../context';
import * as SC from './style';
import { RefundPledgeModal } from '../../Modal';
import { observer } from 'mobx-react-lite';

export const RefundModalButton = observer(() => {
  const refundStore = useCommonGoodRefundable();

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
