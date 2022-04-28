import { observer } from 'mobx-react-lite';
import { useAccountStore } from '../../../context';
import * as SC from './style';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { formatAddress } from '../../../utils';
import { useEffect } from 'react';

export const WalletConnectButton = observer(() => {
  const accountStore = useAccountStore();
  useEffect(() => {
    setTimeout(() => {
      if (!accountStore.connected) {
        accountStore.connect();
      }
    }, 100);
  }, [accountStore]);

  return !accountStore.initial ? (
    <SC.ConnectButton
      variant="contained"
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      onClick={!accountStore.connected ? accountStore.connect : () => {}}
      notOnNetwork={accountStore.notOnNetwork}
      connected={accountStore.connected}
    >
      <>
        {accountStore.connection && (
          <svg
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="8" fill="url(#u49fk4on4a)" />
            <defs>
              <radialGradient
                id="u49fk4on4a"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="rotate(122.619 4.948 7.58) scale(14.8408)"
              >
                <stop stopColor="#2DE3A2" />
                <stop offset="1" stopColor="#0CC498" />
              </radialGradient>
            </defs>
          </svg>
        )}
        {accountStore.notOnNetwork
          ? 'Wrong Network'
          : accountStore.connection?.account
          ? formatAddress(accountStore.connection?.account)
          : 'Connect Your Wallet'}
        {accountStore.notOnNetwork && (
          <InfoOutlinedIcon
            color="inherit"
            style={{
              marginLeft: 10,
            }}
          />
        )}
      </>
    </SC.ConnectButton>
  ) : null;
});
