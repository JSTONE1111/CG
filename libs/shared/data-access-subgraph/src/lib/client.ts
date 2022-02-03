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

export function createClient(
  subgraph = 'api.thegraph.com/subgraphs/name/gershido/common-good-demo',
  clientOptions?: ApolloClientOptions<NormalizedCacheObject>
) {
  const httpLink = new HttpLink({
    uri: `https://${subgraph}`,
  });

  const wsLink = new WebSocketLink({
    uri: `wss://${subgraph}`,
    options: {
      reconnect: true,
    },
  });

  const splitLink = split(
    ({ query }) => {
      const definition = getMainDefinition(query);
      return (
        definition.kind === 'OperationDefinition' &&
        definition.operation === 'subscription'
      );
    },
    wsLink,
    httpLink
  );

  const client = new ApolloClient({
    ...clientOptions,
    link: splitLink,
    cache: new InMemoryCache({
      possibleTypes: introspectionQueryResultData.possibleTypes,
    }),
  });

  return client;
}
