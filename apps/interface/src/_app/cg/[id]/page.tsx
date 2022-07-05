import * as React from 'react';
import { Box } from '@mui/material';
import { GetServerSideProps } from 'next/types';
import { AppBar, DataPanel, Tabs } from '@commongood/interface/page-commongood';
import {
  getBuiltGraphSDK,
  SubgraphQueries,
} from '@commongood/shared/subgraph-client';

const sdk = getBuiltGraphSDK();

type CommonGoodPageProps = SubgraphQueries;

export default function CommonGoodPage() {
  return (
    <>
      <AppBar />
      <Box mt={-20}>
        <DataPanel />
      </Box>
      <Tabs />
    </>
  );
}

export const getServerSideProps: GetServerSideProps<
  CommonGoodPageProps,
  { id: string }
> = async (ctx) => {
  try {
    const commonGoodId = `${ctx.query['id']}`;
    console.log('CommonGoodPage server side', {
      commonGoodId,
    });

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
