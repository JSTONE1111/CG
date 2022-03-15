import React, { useContext } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import * as SC from './style';
import { Box, Stack } from '@mui/material';
import {
  CommonGoodContext,
  ModalContext,
  Web3Context,
} from '../../../../context';
import { useRefundPledgeQuery } from '../../../../generated/subgraph';
import { usePledgeToken } from '../../../../hooks/usePledgeToken';
import { ethers } from 'ethers';
import { useEnsAddressQuery } from '../../../../hooks/useEnsAddressQuery';

interface RefundPledgeModalProps {}

function InfoField({
  label,
  value,
  suffix,
}: {
  label: string;
  value?: string;
  suffix?: string;
}) {
  return (
    <SC.InfoField>
      <SC.InfoFieldLabel>{label}</SC.InfoFieldLabel>
      <SC.InfoFieldValueBox>
        <SC.InfoFieldValue>{value}</SC.InfoFieldValue>
        {suffix ? (
          <SC.InfoFieldValueSuffix>{suffix}</SC.InfoFieldValueSuffix>
        ) : null}
      </SC.InfoFieldValueBox>
    </SC.InfoField>
  );
}
export const RefundPledgeModal: React.VFC<RefundPledgeModalProps> = () => {
  const commonGood = useContext(CommonGoodContext);
  const [isLoading, setIsLoading] = React.useState(false);
  const { context, withdrawPledge } = useContext(Web3Context);
  const pledgeToken = usePledgeToken();
  const { data } = useRefundPledgeQuery({
    variables: {
      id: `${commonGood.address.toLowerCase()}-${context?.account?.toLowerCase()}`,
    },
  });
  const { open, handleClose } = useContext(ModalContext);
  const pledge = data?.pledgeCG;

  const ensAddressResult = useEnsAddressQuery(pledge?.pledger);
  const formatAmount = (amount: number) => {
    const val = amount || 0;
    return ethers.utils
      .formatUnits(String(val), pledgeToken?.decimals || 0)
      .toLocaleString();
  };

  function onClose() {
    if (isLoading) {
      return;
    }
    handleClose();
  }

  async function onRefund() {
    setIsLoading(true);
    try {
      await withdrawPledge(commonGood.address);
      handleClose();
    } finally {
      setIsLoading(false);
    }
  }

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
          <InfoField
            label="Pledge amount"
            value={formatAmount(pledge?.amount)}
            suffix={pledgeToken.symbol}
          />
          <InfoField
            label="Wallet address"
            value={
              !ensAddressResult.isLoading ? ensAddressResult.data?.address : ''
            }
          />
        </Stack>
        <Box display="flex" justifyContent="flex-end" mt={3}>
          <SC.SubmitButton
            disabled={isLoading}
            disableRipple
            variant="contained"
            onClick={onRefund}
          >
            Refund
          </SC.SubmitButton>
        </Box>
      </SC.ModalContent>
    </SC.Modal>
  );
};
