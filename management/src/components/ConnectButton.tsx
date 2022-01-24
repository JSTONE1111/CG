import { useAccount } from "context/AccountContext";
import { useEffect } from "react";
import { Button } from "react-bootstrap";

export default function ConnectButton() {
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
        {connecting ? "Connecting..." : connected ? "Connected" : "Connect"}
      </Button>
      {account && <div>connected account: {account}</div>}
    </div>
  );
}
