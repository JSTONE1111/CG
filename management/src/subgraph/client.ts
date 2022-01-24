import {
  ApolloClient,
  InMemoryCache,
  split,
  HttpLink,
} from "@apollo/client";
import { getMainDefinition } from "@apollo/client/utilities";
import { WebSocketLink } from "@apollo/client/link/ws";

export const createClient = (subgraph:string) => {
  const httpLink = new HttpLink({
    uri: `http://${subgraph}`,
  });
  
  const wsLink = new WebSocketLink({
    uri: `ws://${subgraph}`,
    options: {
      reconnect: true,
    },
  });
  
  const splitLink = split(
    ({ query }) => {
      const definition = getMainDefinition(query);
      return (
        definition.kind === "OperationDefinition" &&
        definition.operation === "subscription"
      );
    },
    wsLink,
    httpLink
  );
  
  const client = new ApolloClient({
    link: splitLink,
    cache: new InMemoryCache(),
  });
  return client;  
}