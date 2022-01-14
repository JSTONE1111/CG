import { useState, useEffect, useCallback } from "react";
import { Button } from "react-bootstrap";
import { useWeb3Context } from "../context/Web3Context";
import { getWeb3, onAccountChange } from "../api/Web3";

const useAccount = () => {
  const web3Context = useWeb3Context();
  const signer = web3Context.state.signer;
  const account = web3Context.state.account;
  const updateAccount = web3Context.updateAccount;

  const [connecting, setConnecting] = useState(false);
  const connect = useCallback(() => {
    const connect = async () => {
      let data = await getWeb3();
      if (data) {
        updateAccount(data);
        onAccountChange(signer, updateAccount);
      }
    };
    if (!connecting) {
      setConnecting(true);
      connect();
      setConnecting(false);
    }
  }, [connecting, signer, updateAccount]);
  return {
    connected: !!account,
    connect,
    connecting,
    account,
  };
};

export default function ConnectButton() {
  const { connect, connecting, connected, account } = useAccount();

  useEffect(() => {
    if (!connected) connect();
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
      <div>account: {account}</div>
    </div>
  );
}
