import React, { useCallback, useContext, useMemo } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import * as SC from './style';
import { observer } from 'mobx-react-lite';
import { Box, Stack } from '@mui/material';
import {
  ModalContext,
  useAccountStore,
  useCommonGood,
} from '../../../../context';
import { RefundInfoField } from './RefundInfoField';
import { createRefundPledgeModalStore } from './RefundPledgeModalStore';

export const RefundPledgeModal = observer(() => {
  const commonGood = useCommonGood();
  const { open, handleClose } = useContext(ModalContext);
  const accountStore = useAccountStore();
  const { pledgeAmount, ensAddress, isLoading, withdrawPledge } = useMemo(
    // both the commonGood, accountStore are not likely to change as pointers but their observable content will:
    () => createRefundPledgeModalStore(commonGood, accountStore),
    [commonGood, accountStore]
  );
  const onClose = useCallback(() => {
    if (!isLoading) {
      handleClose();
    }
  }, [isLoading, handleClose]);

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
            value={pledgeAmount}
            suffix={commonGood.contractToken.symbol}
          />
          <RefundInfoField label="Wallet address" value={ensAddress || ''} />
        </Stack>
        <Box display="flex" justifyContent="flex-end" mt={3}>
          <SC.SubmitButton
            disabled={isLoading}
            disableRipple
            variant="contained"
            onClick={withdrawPledge}
          >
            Refund
          </SC.SubmitButton>
        </Box>
      </SC.ModalContent>
    </SC.Modal>
  );
});
