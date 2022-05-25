import { useAccountStore } from '../context';
import React from 'react';
import { Button } from 'react-bootstrap';
import { observer } from 'mobx-react-lite';

const ConnectAccountButton: React.VFC<{
  messages?: {
    connecting: string;
    connected: string;
    connect: string;
  };
}> = observer(
  ({
    messages = {
      connecting: 'Waiting For Metamask',
      connected: 'Connected',
      connect: 'Connect',
    },
  }) => {
    // You should never initiate a connection request on page load
    const accountStore = useAccountStore();
    return (
      <div>
        <Button
          variant="primary"
          disabled={
            accountStore.requestingAccess ||
            accountStore.notOnNetwork ||
            accountStore.connected
          }
          onClick={accountStore.connect}
        >
          {accountStore.requestingAccess
            ? messages.connecting
            : accountStore.connected
            ? messages.connected
            : messages.connect}
        </Button>
        {(accountStore.connection && (
          <div>
            {`
              Connected to: ${accountStore.connection.account} on: ${accountStore.connection.networkName}`}
          </div>
        )) ||
          (accountStore.notOnNetwork && (
            <div>
              {`
              Please connect to ${accountStore.supportedChain.chainId} currently on: ${accountStore.currentChain}`}
            </div>
          ))}
      </div>
    );
  }
);

export default ConnectAccountButton;
