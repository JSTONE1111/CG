import {
  ApolloClient,
  InMemoryCache,
  split,
  HttpLink,
  ApolloClientOptions,
  NormalizedCacheObject,
} from '@apollo/client';
import { getMainDefinition } from '@apollo/client/utilities';
import { WebSocketLink } from '@apollo/client/link/ws';
import introspectionQueryResultData from './generated/fragmentTypes.json';

export function createApolloClient(
  subgraph = (process.env['NX_SUBGRAPH_URL'] || ''),
  clientOptions?: ApolloClientOptions<NormalizedCacheObject>
) {
  const httpLink = new HttpLink({
    uri: subgraph,
  });

  const wsSubgraphUrl = new URL(subgraph);
  wsSubgraphUrl.protocol = wsSubgraphUrl.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsLink = typeof window !== 'undefined' ? new WebSocketLink({
    uri: `${wsSubgraphUrl}`,
    options: {
      reconnect: true,
    },
  }) : null;

  const splitLink = typeof window !== 'undefined' ? split(
    ({ query }) => {
      const definition = getMainDefinition(query);
      return (
        definition.kind === 'OperationDefinition' &&
        definition.operation === 'subscription'
      );
    },
    wsLink!,
    httpLink
  ) : httpLink;

  const client = new ApolloClient({
    ...clientOptions,
    link: splitLink,
    cache: new InMemoryCache({
      possibleTypes: introspectionQueryResultData.possibleTypes,
    }),
  });

  return client;
}
