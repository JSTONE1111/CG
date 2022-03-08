import React, { useState, useMemo } from 'react';
import Button from 'react-bootstrap/Button';
import { BigNumber, utils } from 'ethers';
import { AccountConnection, SafeTransactionStore } from '../context';
import { SafeTransaction } from '@gnosis.pm/safe-core-sdk-types';

const getValueFormatted = (val: string) => {
  const formattedValTemp = BigNumber.from(val)
    .mul('1000')
    .div(BigNumber.from('1000000000000000000'));
  const formattedVal = utils.formatUnits(formattedValTemp, 3);
  return formattedVal.toString();
};

const TransactionDetails: React.VFC<{
  transaction: SafeTransaction;
}> = ({ transaction }) => {
  return (
    <>
      <div>to: {transaction.data.to}</div>
      <div>value: {getValueFormatted(transaction.data.value)}</div>
      <div>data: {transaction.data.data}</div>
    </>
  );
};

export const TransactionItem: React.FC<{
  transactionContainer: SafeTransactionStore;
  owners: string[];
  threshold: number;
  accountConnection: AccountConnection;
}> = ({ transactionContainer, owners, threshold, accountConnection }) => {
  const canApprove = useMemo(() => {
    const isOwner: boolean = owners
      .map((val) => val.toLowerCase())
      .includes(accountConnection.account.toLowerCase());

    const alreadyApproved =
      transactionContainer.approvedOwners?.includes(
        accountConnection.account.toLowerCase()
      ) || false;

    if (isOwner && !alreadyApproved && !transactionContainer.created) {
      return true;
    } else {
      return false;
    }
  }, [
    owners,
    accountConnection.account,
    transactionContainer.approvedOwners,
    transactionContainer.created,
  ]);

  const [canExecute, setCanExecute] = useState(false);

  const handleApprove = async (e: any) => {
    e.preventDefault();
    await approveTransaction(safe, transaction);
    const numOwnersApproved = ownersApproved.length + 1;
    setOwnersApproved([...ownersApproved, currentAccount]);
    if (numOwnersApproved >= threshold) {
      setTransactionStatus('approved');
      setCanExecute(true);
    }
  };

  const handleExecute = async (e: any) => {
    e.preventDefault();
    transactionContainer.execute();
  };

  return (
    <div>
      <div>status: {transactionContainer.state}</div>
      {transactionContainer.transaction && (
        <TransactionDetails transaction={transactionContainer.transaction} />
      )}
      <div>Owners Approved:</div>
      <ul>
        {ownersApproved.map((owner) => (
          <li key={owner}>{owner}</li>
        ))}
      </ul>
      <Button
        variant="primary"
        disabled={!canApprove}
        onClick={(e) => {
          handleApprove(e);
        }}
      >
        Approve (off-chain)
      </Button>
      <Button
        variant="primary"
        disabled={!canExecute}
        onClick={(e) => {
          handleExecute(e);
        }}
      >
        Execute
      </Button>
    </div>
  );
};
