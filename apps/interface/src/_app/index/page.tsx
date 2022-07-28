import { ChakraProvider, Container, SimpleGrid } from '@chakra-ui/react';
import { GetServerSideProps } from 'next/types';
import { SubgraphQueries, sdk } from '@commongood/shared/subgraph-client';
import { Navbar } from '@commongood/interface/layouts';
import { themeV2 } from '@commongood/interface/theme';
import Link from 'next/link';
import { useRootStore } from '@commongood/interface/components';
import { Hero } from './_components/Hero';
import { CgCard } from './_components/CgCard';

export type HomePageProps = SubgraphQueries;

export default function HomeScreen() {
  const rootStore = useRootStore();
  return (
    <ChakraProvider theme={themeV2}>
      <Navbar />
      <Hero />
      <Container variant="primary">
        <SimpleGrid
          maxW="1000px"
          mx="auto"
          columns={{ lg: 3, md: 2 }}
          spacing="6"
        >
          {rootStore.commonGoodsStore.stores
            .map((store) => store.commonGood)
            .map((commonGood) => {
              return (
                <Link key={commonGood.id} href={`/cg/${commonGood.id}`}>
                  <a>
                    <CgCard
                      image={commonGood.mainPhotoUrl}
                      title={commonGood.title}
                      raisedAmount={commonGood.raisedAmount}
                      pledgers={commonGood.pledgerCount}
                    />
                  </a>
                </Link>
              );
            })}
        </SimpleGrid>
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
