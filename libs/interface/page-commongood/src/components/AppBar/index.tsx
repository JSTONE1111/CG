import { Navbar } from '@commongood/interface/layouts';
import { Box } from '@mui/material';
import { PrimaryContainer } from '@commongood/interface/components';
import * as SC from './style';
import { SubHeader } from './SubHeader';

const AppBar = () => {
  return (
    <SC.AppBarWrapper>
      <PrimaryContainer>
        <Box py={2} mb={14}>
          <Navbar />
        </Box>
      </PrimaryContainer>
      <PrimaryContainer>
        <SubHeader />
      </PrimaryContainer>
    </SC.AppBarWrapper>
  );
};

export default AppBar;
