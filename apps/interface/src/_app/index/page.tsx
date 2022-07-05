import { Box, ChakraProvider, Container, Stack } from '@chakra-ui/react';
import { Heading } from '@chakra-ui/react';
import { GetServerSideProps } from 'next/types';
import {
  getBuiltGraphSDK,
  SubgraphQueries,
} from '@commongood/shared/subgraph-client';
import { Navbar } from '@commongood/interface/layouts';
import { theme } from '@commongood/interface/theme';
import Link from 'next/link';
import { useRootStore } from '@commongood/interface/components';

const sdk = getBuiltGraphSDK();
export type HomePageProps = SubgraphQueries;

export default function HomeScreen() {
  const rootStore = useRootStore();
  return (
    <ChakraProvider theme={theme}>
      <Box bg="blue.dark">
        <Container variant="primary">
          <Navbar />
        </Container>
      </Box>
      <Container variant="primary">
        <Heading my="12" size="2xl">
          Recent CommonGoods
        </Heading>
        <Stack marginY="12" spacing="6">
          {rootStore.commonGoodsStore.stores
            .map((store) => store.commonGood)
            .map((commonGood) => {
              return (
                <Link key={commonGood.id} href={`/cg/${commonGood.id}`}>
                  <a>
                    <Box p="6" shadow="md" rounded="md">
                      <p>{`Title: ${commonGood.title}`}</p>
                      <p>{`Address: ${commonGood.id}`}</p>
                      <p>{`Total: ${commonGood.raisedAmount}`}</p>
                    </Box>
                  </a>
                </Link>
              );
            })}
        </Stack>
      </Container>
    </ChakraProvider>
  );
}

export const getServerSideProps: GetServerSideProps<
  HomePageProps
> = async () => {
  try {
    return {
      props: {
        CommonGoodList: await sdk.CommonGoodList(),
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};
