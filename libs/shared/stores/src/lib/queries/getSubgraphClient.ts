import { ApolloClient, NormalizedCacheObject } from '@apollo/client';
import { createApolloClient } from '@commongood/shared/data-access-subgraph';

let subgraphClient: ApolloClient<NormalizedCacheObject>;
export const getSubgraphClient = () => {
  const clientUrl = process.env.NEXT_PUBLIC_SUBGRAPH_URL;
  if (!clientUrl) {
    throw new Error('Subgraph Client Url not provided');
  }
  if (!subgraphClient) {
    subgraphClient = createApolloClient(clientUrl);
  }
  return subgraphClient!;
};
