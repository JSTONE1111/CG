import { Logo } from './images';
import * as SC from './style';
import { WalletConnectButton } from './WalletConnectButton';

export const Header = () => {
  return (
    <SC.HeaderToolbar>
      <SC.HeaderLogoWrapper to="/">
        <Logo />
      </SC.HeaderLogoWrapper>

      <SC.HeaderNavWrapper>
        <SC.NavItem href="#" underline="none">
          Initiate CG
        </SC.NavItem>
        <SC.NavItem href="#" underline="none">
          How it works
        </SC.NavItem>
      </SC.HeaderNavWrapper>
      <WalletConnectButton />
    </SC.HeaderToolbar>
  );
};
