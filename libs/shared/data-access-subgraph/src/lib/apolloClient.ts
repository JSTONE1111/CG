import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloClientOptions,
  NormalizedCacheObject,
} from '@apollo/client';
import introspectionQueryResultData from './generated/fragmentTypes.json';

export function createApolloClient(
  subgraph = (process.env['NX_SUBGRAPH_URL'] || ''),
  clientOptions?: ApolloClientOptions<NormalizedCacheObject>
) {
  const httpLink = new HttpLink({
    uri: subgraph,
  });

  const client = new ApolloClient({
    ...clientOptions,
    link: httpLink,
    cache: new InMemoryCache({
      possibleTypes: introspectionQueryResultData.possibleTypes,
    }),
  });

  return client;
}
