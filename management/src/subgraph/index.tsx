import { useSubscription as apolloUseSubscription } from '@apollo/client';
import { createClient } from './client';
import { subgraphProviderHoc } from './subgraph-hoc';
import {
  CommonGoodFactoryQuery,
  CommonGoodFactoryQueryQueryResults
} from './subscriptions';
import { env } from 'env';

if (!env.SUBGRAPH) {
  throw new Error('missing SUBGRAPH in env');
}

export const withCGSubgraphProvider = subgraphProviderHoc(
  createClient(env.SUBGRAPH)
);
export const useSubgraph = () =>
  apolloUseSubscription<CommonGoodFactoryQueryQueryResults>(
    CommonGoodFactoryQuery
  );

export * from './subscriptions';
export * from './types';
