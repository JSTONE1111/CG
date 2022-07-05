import { Box, ChakraProvider } from '@chakra-ui/react';
import { Navbar } from '@commongood/interface/layouts';
import { theme } from '@commongood/interface/theme';
import Container from '@mui/material/Container';
import { CreateCommonGood } from '../../components/management/CreateCG';

export interface CreateScreenProps {}
export default function CreateScreen(props: CreateScreenProps) {
  return (
    <>
      <ChakraProvider theme={theme}>
        <Box bg="blue.dark">
          <Navbar />
        </Box>
      </ChakraProvider>
      <Container>
        <CreateCommonGood />
      </Container>
    </>
  );
}

export const getServerSideProps = async () => {
  return {
    props: {},
  };
};
