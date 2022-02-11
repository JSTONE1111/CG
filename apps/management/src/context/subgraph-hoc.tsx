import React from 'react';
import { ApolloClient } from '@apollo/client';
import { ApolloProvider as SubgraphApolloProvider } from '@commongood/shared/data-access-subgraph/apollo';
import { createApolloClient as createSubgraphApolloClient } from '@commongood/shared/data-access-subgraph';
import { env } from '../env';

interface WithCGSubgraph {}

const subgraphProviderHoc =
  (client: ApolloClient<any>) =>
  <T extends WithCGSubgraph = WithCGSubgraph>(
    WrappedComponent: React.ComponentType<T>
  ) => {
    const displayName =
      WrappedComponent.displayName || WrappedComponent.name || 'Component';

    const ComponentWithProvider = (props: Omit<T, keyof WithCGSubgraph>) => {
      return (
        <SubgraphApolloProvider client={client}>
          <WrappedComponent {...(props as T)} />
        </SubgraphApolloProvider>
      );
    };
    ComponentWithProvider.displayName = `withCGSubgraph(${displayName})`;

    return ComponentWithProvider;
  };

export const withCGSubgraphProvider = subgraphProviderHoc(
  createSubgraphApolloClient(env.REACT_APP_SUBGRAPH_URL)
);
