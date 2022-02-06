import { useAccount } from '../context/AccountContext';
import React, { useEffect } from 'react';
import { Button } from 'react-bootstrap';

const ConnectAccountButton: React.VFC<{
  messages?: {
    connecting: string;
    connected: string;
    connect: string;
  };
}> = ({
  messages = {
    connecting: 'Connecting...',
    connected: 'Connected',
    connect: 'Connect',
  },
}) => {
  const { connect, connecting, connected, account } = useAccount();

  useEffect(() => {
    if (!connected && !connecting) connect();
  });

  return (
    <div>
      <Button
        variant="primary"
        disabled={connecting || connected}
        onClick={connect}
      >
        {connecting
          ? messages.connecting
          : connected
          ? messages.connected
          : messages.connect}
      </Button>
      {account && <div>connected account: {account}</div>}
    </div>
  );
};

export default ConnectAccountButton;
