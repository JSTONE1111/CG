import React from 'react';
import { createApolloClient as createSubgraphApolloClient } from '@commongood/shared/data-access-subgraph';
import { ApolloProvider } from '@commongood/shared/data-access-subgraph/apollo';
import { env } from '../env';
import { RootStoreProvider } from './RootProvider';

export const subgraphClient = createSubgraphApolloClient(
  env.REACT_APP_SUBGRAPH_URL
);

const SubgraphApolloProvider: React.FC = ({ children }) => (
  <ApolloProvider client={subgraphClient}>{children}</ApolloProvider>
);

const compose = (providers: React.ElementType[]) =>
  providers.reduce((Prev, Curr) => ({ children }) => {
    const comp = Prev ? (
      <Prev>
        <Curr>{children}</Curr>
      </Prev>
    ) : (
      <Curr>{children}</Curr>
    );
    return comp;
  });

export const Provider = compose([SubgraphApolloProvider, RootStoreProvider]);
