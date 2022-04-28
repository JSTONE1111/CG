import React from 'react';
import {
  ModalContextProvider,
  ModalContext,
  useAccountStore,
  useCommonGood,
} from '../../../context';
import * as SC from './style';
import { RefundPledgeModal } from '../../Modal/views/RefundPledgeModal';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { lazyObservable } from 'mobx-utils';
import { getPledgesForAddress } from '../../../api/subgraph';

export const RefundModalButton = observer(() => {
  const accountStore = useAccountStore();
  const commonGood = useCommonGood();
  const { show } = useLocalObservable(() => {
    const lazyHasPledges = lazyObservable<boolean>((sink) => {
      if (accountStore.connection?.account) {
        getPledgesForAddress(accountStore.connection?.account).then((pledges) =>
          sink(
            !!pledges.find(
              (pledge) => pledge.commonGood.id === commonGood.address
            )
          )
        );
      }
    }, false);
    return {
      get show() {
        return lazyHasPledges.pending ? false : lazyHasPledges.current();
      },
    };
  });

  if (!show) {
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
        <RefundPledgeModal />
      </>
    </ModalContextProvider>
  );
});
