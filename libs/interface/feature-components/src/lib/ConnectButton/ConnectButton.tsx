import { Button, chakra, Text } from '@chakra-ui/react';
import { observer } from 'mobx-react-lite';
import { useId } from 'react';
import { useRootStore } from '../RootStoreProvider';

const BaseButton = chakra(Button, {
  baseStyle: {
    borderRadius: '2.5rem',
    border: '1px solid #EDEDED',
  },
});

export interface ConnectButtonProps {
  onClick?: () => void;
}
export const ConnectButton = observer<ConnectButtonProps>(({ onClick }) => {
  const { accountStore } = useRootStore();
  const address = accountStore.connection?.account;
  console.log('connected', accountStore.connected);

  if (!accountStore.connected || !address) {
    if (accountStore.notOnNetwork) {
      return (
        <BaseButton
          px="4"
          py="2"
          fontWeight="normal"
          colorScheme="red"
          onClick={() => {
            if (onClick) onClick();
            accountStore.connect();
          }}
        >
          <Text ml="2" pl="2" color="white" fontWeight="500">
            Wrong Network
          </Text>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.7415 4.63636C7.67463 4.63636 4.37782 7.93318 4.37782 12C4.37782 16.0668 7.67463 19.3636 11.7415 19.3636C15.8083 19.3636 19.1051 16.0668 19.1051 12C19.1051 7.93318 15.8083 4.63636 11.7415 4.63636ZM2.74146 12C2.74146 7.02944 6.77089 3 11.7415 3C16.712 3 20.7415 7.02944 20.7415 12C20.7415 16.9706 16.712 21 11.7415 21C6.77089 21 2.74146 16.9706 2.74146 12ZM11.7415 11.1816C12.1933 11.1816 12.5596 11.548 12.5596 11.9998V15.2725C12.5596 15.7244 12.1933 16.0907 11.7415 16.0907C11.2896 16.0907 10.9233 15.7244 10.9233 15.2725V11.9998C10.9233 11.548 11.2896 11.1816 11.7415 11.1816ZM11.7415 7.90909C11.2896 7.90909 10.9233 8.2754 10.9233 8.72727C10.9233 9.17914 11.2896 9.54545 11.7415 9.54545H11.7496C12.2015 9.54545 12.5678 9.17914 12.5678 8.72727C12.5678 8.2754 12.2015 7.90909 11.7496 7.90909H11.7415Z"
              fill="white"
            />
          </svg>
        </BaseButton>
      );
    }

    return (
      <BaseButton
        px="4"
        py="2"
        fontWeight="normal"
        onClick={() => {
          if (onClick) onClick();
          accountStore.connect();
        }}
      >
        Connect
      </BaseButton>
    );
  }

  const shortAddress = `${address.substring(0, 6)}...${address.substring(
    address.length - 4,
    address.length
  )}`;

  return (
    <BaseButton
      px="4"
      py="2"
      bg="white"
      _hover={{
        bg: 'white',
      }}
    >
      <ConnectedIndicator />
      <Text ml="2" color="#2f80ed" fontWeight="500">
        {shortAddress}
      </Text>
    </BaseButton>
  );
});

function ConnectedIndicator() {
  const gradientId = useId();
  return (
    <svg
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="8" fill={`url(#${gradientId})`} />
      <defs>
        <radialGradient
          id={gradientId}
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
  );
}
