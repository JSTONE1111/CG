import * as SC from './style';
import { Header } from './Header';
import { SubHeader } from '././SubHeader';

const AppBar = () => {
  return (
    <SC.AppBarWrapper>
      <Header />
      <SubHeader />
    </SC.AppBarWrapper>
  );
};

export default AppBar;
