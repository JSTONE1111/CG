import { useCallback, useContext } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import * as SC from './style';
import { observer } from 'mobx-react-lite';
import { Box, Stack } from '@mui/material';
import { RefundInfoField } from './RefundInfoField';
import { RefundStore } from '@commongood/shared/stores';
import { ModalContext } from '../../../../contexts/ModalContext';
import { useCommonGood } from '@commongood/interface/components';

export const RefundPledgeModal = observer(
  ({ store }: { store: RefundStore }) => {
    const commonGood = useCommonGood();
    const { open, handleClose } = useContext(ModalContext);

    const onClose = useCallback(() => {
      if (!store.task.isLoading) {
        handleClose();
      }
    }, [store.task.isLoading, handleClose]);

    return (
      <SC.Modal open={open} onClose={onClose}>
        <SC.ModalContent>
          <SC.CloseButton disableRipple onClick={onClose}>
            <CloseIcon />
          </SC.CloseButton>
          <Box display="flex" alignItems="center">
            <SC.ModalTitle>Refund Pledge</SC.ModalTitle>
          </Box>
          <SC.ModalDescription>
            Refund of the pledged funds is available.
            <br />
            The following is the on-chain data reflecting the total pledge from
            your connected account. Click Refund to initiate a contract call for
            transferring the funds back to your wallet.
            <br />
            <br />
            You will have to sign the transaction with your wallet (gas costs
            should be payed).
          </SC.ModalDescription>
          <Stack spacing={3} mt={3}>
            <RefundInfoField
              label="Pledge amount"
              value={store.pledgeAmount}
              suffix={commonGood.pledgeToken.symbol}
            />
            <RefundInfoField
              label="Wallet address"
              value={commonGood.contractAddress || ''}
            />
          </Stack>
          <Box display="flex" justifyContent="flex-end" mt={3}>
            <SC.SubmitButton
              disabled={store.task.isLoading}
              disableRipple
              variant="contained"
              onClick={() => store.withdraw()}
            >
              Refund
            </SC.SubmitButton>
          </Box>
        </SC.ModalContent>
      </SC.Modal>
    );
  }
);
