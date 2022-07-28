import { GetServerSideProps } from 'next/types';
import { sdk, SubgraphQueries } from '@commongood/shared/subgraph-client';

type CommonGoodPageProps = SubgraphQueries;

export { CommonGoodPage as default } from '@commongood/interface/page-commongood';

export const getServerSideProps: GetServerSideProps<
  CommonGoodPageProps,
  { id: string }
> = async (ctx) => {
  try {
    const commonGoodId = `${ctx.query['id']}`;
    return {
      props: {
        CommonGoodPage: await sdk.CommonGoodPage({
          id: commonGoodId.toLowerCase(),
          commonGoodId: commonGoodId.toLowerCase(),
        }),
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};
