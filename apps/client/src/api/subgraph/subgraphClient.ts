import { ApolloClient, NormalizedCacheObject } from '@apollo/client';
import { createApolloClient } from '@commongood/shared/data-access-subgraph';
import { env } from '../../env';

let subgraphClient: ApolloClient<NormalizedCacheObject>;
export const getSubgraphClient = () => {
  if (!subgraphClient) {
    subgraphClient = createApolloClient(env.REACT_APP_SUBGRAPH_URL);
  }
  return subgraphClient!;
};
